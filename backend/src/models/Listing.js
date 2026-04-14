const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Listing = sequelize.define('annonce', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  property_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'maisons',
      key: 'id',
    },
  },
  prix_nuit: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  disponibilite_debut: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  disponibilite_fin: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  statut: {
    type: DataTypes.ENUM('active', 'inactive', 'rented'),
    defaultValue: 'active',
  },
  date_creation: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
});

module.exports = Listing;