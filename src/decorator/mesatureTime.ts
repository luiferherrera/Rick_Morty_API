/**
 * Method decorator that measures and logs execution time
 * 
 * Usage:
 * class MyClass {
 *   @MeasureTime
 *   sync myMethod() {
 *     // method code
 *   }
 * }
 */
export function MeasureTime(_t: any, _p: string, descriptor: PropertyDescriptor) {
  const originalMethod = descriptor.value

  descriptor.value = async function (...args: any[]) {
    const startTime = performance.now()
    try {
      const result = await originalMethod.apply(this, args)

      const endTime = performance.now()
      const duration = (endTime - startTime).toFixed(2)

      console.log(`\n**Query execution** Status: Completed - Duration: ${duration}ms\n`)

      return result
    } catch (error) {
      const endTime = performance.now()
      const duration = (endTime - startTime).toFixed(2)
      console.log(`\n**Query execution** Status: Failed - Duration: ${duration}ms\n`)
      console.error(`Error: ${error}`)
      throw error
    }
  }

  return descriptor
}