import express, { type Application } from 'express'
import { ApolloServer } from 'apollo-server-express'
import cors from 'cors'
import { schema } from './graphql/schema.js'
import { loggerMiddleware } from './middleware/logger.js'
import cronService from './service/cron.js';


export async function createApp(): Promise<Application> {
  const app = express()

  // Middleware
  app.use(cors())
  app.use(express.json())
  app.use(express.urlencoded({ extended: true }))

  // Custom logger middleware
  app.use(loggerMiddleware)

  // Health check endpoint
  app.get('/', (_req, res) => {
    res.status(200).json({
      status: 'OK',
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    })
  })

  // Create Apollo Server
  const apolloServer = new ApolloServer({
    schema,
    formatError: (error) => {
      // Evita exponer el stacktrace al cliente
      return {
        message: error.message,
        locations: error.locations || [],
        extensions: {
          code: error.extensions?.code,
        },
      }
    },
  })

  // Start Apollo Server
  await apolloServer.start()

  // Apply Apollo middleware to Express
  apolloServer.applyMiddleware({
    app: app as any,
    path: '/graphql',
    cors: false
  })

  // 404 handler
  app.use((req, res) => {
    res.status(404).json({
      error: 'Not Found',
      message: `Route ${req.url} not found`,
      timestamp: new Date().toISOString()
    })
  })

  // Start cron job
  cronService.startSyncJob();
  return app
}