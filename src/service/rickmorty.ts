import axios from 'axios'

const RICK_MORTY_API_URL = process.env.RICK_MORTY_API_URL || 'https://rickandmortyapi.com/graphql'

export interface RickMortyCharacter {
  id: string
  status: string
  species: string
  gender: string
  name: string
  origin: {
    name: string
  }
}

class RickMortyService {
  async fetchCharacters(ids: number[]): Promise<RickMortyCharacter[]> {
    const query = `
      query GetCharacters($ids: [ID!]!) {
        charactersByIds(ids: $ids) {
          id
          status
          species
          gender
          name
          origin {
            name
          }
        }
      }
    `

    try {
      const response = await axios.post(RICK_MORTY_API_URL, {
        query,
        variables: { ids }
      })

      if (response.data.errors) {
        throw new Error(response.data.errors[0].message)
      }

      return response.data.data.charactersByIds
    } catch (error) {
      console.error('Error fetching characters from Rick and Morty API:', error)
      throw error
    }
  }
}

export default new RickMortyService()