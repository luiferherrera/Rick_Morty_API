import { createApp } from './app.js'
import { connectDatabase } from '../config/database.js'
import Redis from '../config/redis.js'
import 'dotenv/config'

const PORT = process.env.PORT || 4000

async function startServer() {
  try {
    console.log('='.repeat(80))
    console.log('Starting Server')
    console.log('='.repeat(80))

    // Connect to PostgreSQL
    console.log('Connecting to PostgreSQL database')
    await connectDatabase()

    // Check Redis connection
    console.log('Checking Redis connection')
    const redisConnection = await Redis.isConnected()
    if (redisConnection) {
      console.log('Redis is connected and responding')
    } else{
      console.warn('Redis is not responding')
    }

    // Create Express app with Apollo Server
    console.log('Creating Express and Apollo Server')
    const app = await createApp()

    app.listen(PORT, () => {
      console.log('='.repeat(80))
      console.log('Server started successfully')
      console.log(`Server running on: http://localhost:${PORT}`)
      console.log(`GraphQL endpoint: http://localhost:${PORT}/graphql`)
      console.log('='.repeat(80) + '\n')
    })

  } catch (error) {
    console.error('Failed to start server:', error)
    process.exit(1)
  }
}

startServer()