import characterService, { type CharacterFilter } from '../../service/character.js'

export const characterResolvers = {
  Query: {
    /**
     * Get all characters with filters
     */
    characters: async (_: any, { filter }: { filter?: CharacterFilter }) => {
      try {
        console.log(`Search characters with filters: ${JSON.stringify(filter)}`)
        const characters = await characterService.findCharacters(filter || {})
        console.log(`Found ${characters.length} characters`)
        return characters
      } catch (error) {
        console.error('Error searching characters:', error)
        throw new Error('Error searching characters')
      }
    },

    /**
     * Get single character by ID
     */
    character: async (_: any, { id }: { id: number }) => {
      try {
        console.log(`Find character ${id}`)
        const character = await characterService.findCharacterById(id)

        if (!character) {
          console.log(`Character ${id} not found`)
          return null
        }

        console.log(`Found character: ${character.name}`)
        return character
      } catch (error) {
        console.error(`Error fetching character ${id}:`, error)
        throw new Error(`Error fetching character ${id}`)
      }
    }
  }
}