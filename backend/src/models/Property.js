const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Property = sequelize.define('maison', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  owner_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'utilisateurs',
      key: 'id',
    },
  },
  titre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  adresse: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  ville: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  code_postal: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  pays: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'Tunisia',
  },
  chambres: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  salles_de_bain: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  superficie: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  type: {
    type: DataTypes.ENUM('apartment', 'house', 'villa', 'studio'),
    allowNull: false,
  },
  photos: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: [],
  },
  equipements: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: [],
  },
  regles: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
});

module.exports = Property;