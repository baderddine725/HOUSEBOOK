const sequelize = require('../config/database');
const User = require('./User');
const Property = require('./Property');
const Listing = require('./Listing');
const Booking = require('./Booking');
const Review = require('./Review');

// Define associations
User.hasMany(Property, { foreignKey: 'owner_id' });
Property.belongsTo(User, { foreignKey: 'owner_id', as: 'owner' });

Property.hasMany(Listing, { foreignKey: 'property_id' });
Listing.belongsTo(Property, { foreignKey: 'property_id' });

User.hasMany(Booking, { foreignKey: 'tenant_id' });
Booking.belongsTo(User, { foreignKey: 'tenant_id', as: 'tenant' });

Listing.hasMany(Booking, { foreignKey: 'listing_id' });
Booking.belongsTo(Listing, { foreignKey: 'listing_id' });

User.hasMany(Review, { foreignKey: 'user_id' });
Review.belongsTo(User, { foreignKey: 'user_id' });

Listing.hasMany(Review, { foreignKey: 'listing_id' });
Review.belongsTo(Listing, { foreignKey: 'listing_id' });

module.exports = {
  sequelize,
  User,
  Property,
  Listing,
  Booking,
  Review,
  sync: async () => {
    await sequelize.sync({ force: false });
    console.log('Database synced');
  },
};