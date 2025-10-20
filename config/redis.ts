import Redis from 'ioredis'
import 'dotenv/config'

class RedisClient {
  private static instance: Redis.Redis | null = null

  private constructor() { }

  public static getInstance(): Redis.Redis {

    if (!RedisClient.instance) {
      RedisClient.instance = new Redis.Redis({
        host: process.env.REDIS_HOST,
        port: parseInt(process.env.REDIS_PORT || '6379'),
        retryStrategy: (times: number) => (Math.min(times * 50, 2000)),
        maxRetriesPerRequest: 3
      })

      RedisClient.instance.on('connect', () => {
        console.log('Redis connection established')
      })

      RedisClient.instance.on('error', (error) => {
        console.error('Redis connection error:', error)
      })

      RedisClient.instance.on('close', () => {
        console.log('Redis connection closed')
      })
    }

    return RedisClient.instance
  }


  public static async isConnected(): Promise<boolean> {
    try {
      const client = RedisClient.getInstance()
      const result = await client.ping()
      return result === 'PONG'
    } catch (error) {
      console.error('Redis connection failed:', error)
      process.exit(1)
    }
  }

  public static async disconnect(): Promise<void> {
    if (RedisClient.instance) {
      await RedisClient.instance.quit()
      RedisClient.instance = null
      console.log('Redis disconnected')
    }
  }
}
export const redisClient = RedisClient.getInstance()
export default RedisClient