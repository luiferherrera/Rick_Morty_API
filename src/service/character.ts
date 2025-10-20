import { Op } from 'sequelize'
import Character, { type CharacterAttributes } from '../../models/Character.js'
import cacheService from './cache.js'
import rickMortyService, { type RickMortyCharacter } from './rickmorty.js'
import { MeasureTime } from '../decorator/mesatureTime.js'

export interface CharacterFilter {
  status?: string
  species?: string
  gender?: string
  name?: string
  origin?: string
}

class CharacterService {
  /**
   * Find characters with filters and caching
   */
  @MeasureTime
  async findCharacters(filter: CharacterFilter = {}): Promise<CharacterAttributes[]> {
    // Generate cache key
    const cacheKey = cacheService.generateCacheKey(filter)

    // Get from cache
    const cacheCharacters = await cacheService.get<CharacterAttributes[]>(cacheKey)
    if (cacheCharacters) {
      return cacheCharacters
    }

    // Where clause for Sequelize
    const whereClause: any = {}

    if (filter.status) {
      whereClause.status = filter.status
    }

    if (filter.species) {
      whereClause.species = filter.species

    }

    if (filter.gender) {
      whereClause.gender = filter.gender
    }

    if (filter.name) {
      whereClause.name = {
        [Op.iLike]: `%${filter.name}%`
      }
    }

    if (filter.origin) {
      whereClause.origin = filter.origin

    }

    // Search in database
    const characters = await Character.findAll({
      where: whereClause,
      order: [['id', 'ASC']]
    })

    const characterData = characters.map(char => char.toJSON())

    // Save in cache
    await cacheService.set(cacheKey, characterData)

    return characterData
  }

  /**
   * Find character by ID
   */
  async findCharacterById(id: number): Promise<CharacterAttributes | null> {
    const cacheKey = `{id: ${id}}`

    // Get from cache
    const cacheCharacter = await cacheService.get<CharacterAttributes>(cacheKey)
    if (cacheCharacter) {
      return cacheCharacter
    }

    // Search in database
    const character = await Character.findByPk(id)

    if (character) {
      const characterData = character.toJSON()
      await cacheService.set(cacheKey, characterData)
      return characterData
    }

    return null
  }

  /**
   * Sync characters from Rick and Morty API
   */
  async syncCharacters(): Promise<void> {
    try {
      // Get character IDs from the database
      const characters = await Character.findAll();
      const characterIds = characters.map(char => char.id);

      // Fetch updated data from API
      const apiCharacters = await rickMortyService.fetchCharacters(characterIds);

      // Update each character if there are changes
      characters.forEach(async (dbCharacter, index) => {
        const apiChar = apiCharacters[index];
        if (apiChar) {
          dbCharacter.status = apiChar.status;
          dbCharacter.species = apiChar.species;
          dbCharacter.gender = apiChar.gender
          dbCharacter.name = apiChar.name;
          dbCharacter.origin = apiChar.origin.name;
        }

        // Sequelize tracks changes, so will update only if there are changes
        await dbCharacter.save();
      })

      await cacheService.clear();

      console.log('Character synchronization completed.');
    } catch (error) {
      console.error('Error updating characters:', error);
      throw error;
    }
  }

  // /**
  //  * Create or update character
  //  */
  // async upsertCharacter(characterData: RickMortyCharacter): Promise<CharacterAttributes> {
  //   const [character] = await Character.upsert({
  //     id: parseInt(characterData.id),
  //     name: characterData.name,
  //     status: characterData.status,
  //     species: characterData.species,
  //     type: characterData.type || '',
  //     gender: characterData.gender,
  //     origin: characterData.origin.name,
  //     location: characterData.location.name,
  //     image: characterData.image,
  //     episode: characterData.episode.map(ep => ep.name),
  //     url: characterData.url,
  //     created: new Date(characterData.created),
  //     updatedAt: new Date()
  //   });

  //   return character.toJSON();
  // }
}

export default new CharacterService()