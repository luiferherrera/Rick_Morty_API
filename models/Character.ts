import { Model, DataTypes, type Optional } from 'sequelize'
import sequelize from '../config/database.js'

export interface CharacterAttributes {
  id: number
  externalId: number
  status: string
  species: string
  gender: string
  name: string
  origin: string
}

interface CharacterCreationAttributes extends Optional<CharacterAttributes, 'id'> { }

class Character extends Model<CharacterAttributes, CharacterCreationAttributes> implements CharacterAttributes {
  public id!: number
  public externalId!: number
  public status!: string
  public species!: string
  public gender!: string
  public name!: string
  public origin!: string

  public readonly createdAt!: Date
  public readonly updatedAt!: Date
}

Character.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    externalId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isIn: [['Alive', 'Dead', 'unknown']]
      }
    },
    species: {
      type: DataTypes.STRING,
      allowNull: false
    },
    gender: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isIn: [['Female', 'Male', 'Genderless', 'unknown']]
      }
    },
    origin: {
      type: DataTypes.STRING,
      allowNull: false
    }
  },
  {
    sequelize,
    tableName: 'characters',
    modelName: 'Character',
    timestamps: true,
    indexes: [
      {
        fields: ['name']
      },
      {
        fields: ['status']
      },
      {
        fields: ['species']
      },
      {
        fields: ['gender']
      },
      {
        fields: ['origin']
      }
    ]
  }
)

export default Character