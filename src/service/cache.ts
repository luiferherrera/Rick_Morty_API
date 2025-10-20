import { redisClient } from '../../config/redis.js'

const CACHE_EXPIRATION = parseInt(process.env.REDIS_CACHE_EXPIRATION || '3600')

class CacheService {
  /**
   * Generate cache key: filters sorted
   */
  generateCacheKey(filter: any): string {
    const sortedFilter = Object.keys(filter || {})
      .sort()
      .reduce((acc, key) => {
        acc[key] = filter[key]
        return acc
      }, {} as any)

    return JSON.stringify(sortedFilter)
  }

  /**
   * Get data from cache
   */
  async get<T>(key: string): Promise<T | null> {
    try {
      const cachedData = await redisClient.get(key)
      
      if (cachedData) {
        console.log(`Get from cache: ${key}`)
        return JSON.parse(cachedData) as T
      }

      return null
    } catch (error) {
      console.error('Error getting data from cache:', error)
      return null
    }
  }

  /**
   * Save data in cache
   */
  async set(key: string, data: any, expiration: number = CACHE_EXPIRATION): Promise<void> {
    try {
      await redisClient.setex(key, expiration, JSON.stringify(data))
      console.log(`Cache save: ${key} (expires in ${expiration}s)`)
    } catch (error) {
      console.error('Error setting data in cache:', error)
    }
  }

  /**
   * Clear cache
   */
  async clear(): Promise<void> {
    try {
      await redisClient.flushdb();
      console.log('Cache cleared');
    } catch (error) {
      console.error('Error clearing cache:', error);
    }
  }
}

export default new CacheService()