'use strict'

import axios from "axios"

export async function up(queryInterface, _Sequelize) {
  try {
    console.log('🌱 Starting to seed characters from Rick and Morty API...')

    const query = `
        query {
          characters(page: 1) {
            results {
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
        }
      `

    const response = await axios.post('https://rickandmortyapi.com/graphql', {
      query
    })

    const characters = response.data.data.characters.results.slice(0, 15)

    // Transform data to match our database schema
    const charactersData = characters.map(char => ({
      externalId: parseInt(char.id),
      status: char.status,
      species: char.species,
      gender: char.gender,
      name: char.name,
      origin: char.origin.name,
    }))

    await queryInterface.bulkInsert('characters', charactersData, {})

    console.log(`✅ Successfully seeded ${charactersData.length} characters`)
  } catch (error) {
    console.error('❌ Error seeding characters:', error.message)
    throw error
  }
}
export async function down(queryInterface, _Sequelize) {
  await queryInterface.bulkDelete('characters', null, {})
}