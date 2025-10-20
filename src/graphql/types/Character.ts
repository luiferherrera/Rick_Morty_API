export default `
  type Character {
    id: Int!
    status: String!
    species: String!
    gender: String!
    name: String!
    origin: String!
  }

  input CharacterFilterInput {
    status: String
    species: String
    gender: String
    name: String
    origin: String
  }

  type Query {
    characters(filter: CharacterFilterInput): [Character!]!
    character(id: Int!): Character
  }
`