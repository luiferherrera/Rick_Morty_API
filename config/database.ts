import { Sequelize } from 'sequelize'
import 'dotenv/config'

const port = process.env.DB_PORT ? Number(process.env.DB_PORT) : undefined

if (!process.env.DB_NAME || !process.env.DB_USER || !process.env.DB_PASSWORD || !process.env.DB_HOST || !port) {
  throw new Error("Database configuration variables are not properly set in the environment.")
}

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port,
    dialect: 'postgres',
    logging: false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  })

export const connectDatabase = async (): Promise<void> => {
  try {
    await sequelize.authenticate()
    console.log('Database connection established')
  } catch (error) {
    console.error('Unable to connect database:', error)
    process.exit(1)
  }
}

export default sequelize