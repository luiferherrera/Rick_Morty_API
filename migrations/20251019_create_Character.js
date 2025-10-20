'use strict'

export default {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('characters', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      externalId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        unique: true,
      },
      name: {
        type: Sequelize.STRING,
        allowNull: false
      },
      status: {
        type: Sequelize.STRING,
        allowNull: false
      },
      species: {
        type: Sequelize.STRING,
        allowNull: false
      },
      gender: {
        type: Sequelize.STRING,
        allowNull: false
      },
      origin: {
        type: Sequelize.STRING,
        allowNull: false
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: true
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    })

    // Add indexes for better query performance
    await queryInterface.addIndex('characters', ['name'])
    await queryInterface.addIndex('characters', ['status'])
    await queryInterface.addIndex('characters', ['species'])
    await queryInterface.addIndex('characters', ['gender'])
    await queryInterface.addIndex('characters', ['origin'])
  },

  down: async (queryInterface, _Sequelize) => {
    await queryInterface.dropTable('characters')
  }
}