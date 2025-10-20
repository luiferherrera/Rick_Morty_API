import { makeExecutableSchema } from '@graphql-tools/schema'
import characterType from './types/Character.js'
import { characterResolvers } from './resolvers/character.js'

// Combine all type definitions
const typeDefs = [characterType]

// Combine all resolvers
const resolvers = {
  ...characterResolvers
}

export const schema = makeExecutableSchema({ typeDefs, resolvers })

export default schema