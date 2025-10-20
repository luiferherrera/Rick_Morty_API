import type { Request, Response, NextFunction } from 'express'

interface LogInfo {
  timestamp: string
  method: string
  url: string
  ip: string
  userAgent: string
  graphqlQuery?: string
  graphqlVariables?: any
  duration?: number
  statusCode?: number
}

/**
 * Log the incoming request
 */
const logNewRequest = (info: LogInfo) => {
    console.log('='.repeat(80))
    console.log('NEW REQUEST')
    console.log(`Date: ${info.timestamp}`)
    console.log(`Method: ${info.method}`)
    console.log(`URL: ${info.url}`)
    console.log(`IP: ${info.ip}`)
    console.log(`User Agent: ${info.userAgent}`)

    if (info.graphqlQuery) {
      console.log(`Query: ${info.graphqlQuery}`)
      if (info.graphqlVariables && Object.keys(info.graphqlVariables).length) {
        console.log(`Variables: ${JSON.stringify(info.graphqlVariables)}`)
      }
    }
    console.log('='.repeat(80))
}

/**
 * Log the completed request
 */
const logRequestCompleted = (info: LogInfo, duration: number) => {
    console.log('='.repeat(80))
    console.log(`REQUEST COMPLETED`)
    console.log(`Status Code: ${info.statusCode}`)
    console.log(`Duration: ${duration}ms`)
    console.log(`${'='.repeat(80)}\n`)
}

/**
 * Middleware to logs information for each request
 */
export const loggerMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const startTime = Date.now()

  // request information
  const logInfo: LogInfo = {
    timestamp: new Date().toISOString(),
    method: req.method,
    url: req.url,
    ip: req.ip || 'unknown',
    userAgent: req.get('user-agent') || 'unknown'
  }

  // GraphQL query and variables
  if (req.body && req.body.query) {
    const query = req.body.query.replace(/\s+/g, ' ').trim()
    const truncatedQuery = query.length > 200 ? `${query.substring(0, 200)}...` : query
    logInfo.graphqlQuery = truncatedQuery
    logInfo.graphqlVariables = req.body.variables
  }

  logNewRequest(logInfo)

  const originalEnd = res.end

  // Override res.end to log response information
  res.end = function (chunk?: any, encoding?: any, callback?: any): any {
    // Calculate duration
    const duration = Date.now() - startTime
    logInfo.duration = duration
    logInfo.statusCode = res.statusCode

    logRequestCompleted(logInfo, duration)

    // Call original end function
    return originalEnd.call(this, chunk, encoding, callback)
  }

  next()
}