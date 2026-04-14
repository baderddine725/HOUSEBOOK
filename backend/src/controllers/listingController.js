const { Listing, Property, User, Review } = require('../models');
const { Op } = require('sequelize');

// @desc    Get all listings
// @route   GET /api/annonces
// @access  Public
exports.getListings = async (req, res, next) => {
  try {
    let query = {
      include: [
        {
          model: Property,
          include: [
            {
              model: User,
              as: 'owner',
              attributes: ['id', 'nom', 'prenom', 'email'],
            },
          ],
        },
        {
          model: Review,
          attributes: ['id', 'note', 'commentaire'],
        },
      ],
      where: { statut: 'active' },
    };

    // Copy req.query
    const reqQuery = { ...req.query };

    // Fields to exclude
    const removeFields = ['select', 'sort', 'page', 'limit'];

    // Loop over removeFields and delete them from reqQuery
    removeFields.forEach(param => delete reqQuery[param]);

    // Filter by city if provided
    if (reqQuery.ville) {
      query.include[0].where = { ville: reqQuery.ville };
      delete reqQuery.ville;
    }

    // Filter by price range if provided
    if (reqQuery.minPrice || reqQuery.maxPrice) {
      const priceFilter = {};
      if (reqQuery.minPrice) priceFilter[Op.gte] = parseFloat(reqQuery.minPrice);
      if (reqQuery.maxPrice) priceFilter[Op.lte] = parseFloat(reqQuery.maxPrice);
      query.where.prix_nuit = priceFilter;
      delete reqQuery.minPrice;
      delete reqQuery.maxPrice;
    }

    // Filter by property type if provided
    if (reqQuery.type) {
      query.include[0].where = { ...query.include[0].where, type: reqQuery.type };
      delete reqQuery.type;
    }

    // Filter by number of rooms if provided
    if (reqQuery.chambres) {
      query.include[0].where = { ...query.include[0].where, chambres: reqQuery.chambres };
      delete reqQuery.chambres;
    }

    // Sort by price if provided
    if (reqQuery.sortBy) {
      if (reqQuery.sortBy === 'price_asc') {
        query.order = [['prix_nuit', 'ASC']];
      } else if (reqQuery.sortBy === 'price_desc') {
        query.order = [['prix_nuit', 'DESC']];
      } else if (reqQuery.sortBy === 'date') {
        query.order = [['date_creation', 'DESC']];
      }
      delete reqQuery.sortBy;
    }

    // Finding resource
    const listings = await Listing.findAll(query);

    res.status(200).json({
      success: true,
      count: listings.length,
      data: listings,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single listing
// @route   GET /api/annonces/:id
// @access  Public
exports.getListing = async (req, res, next) => {
  try {
    const listing = await Listing.findByPk(req.params.id, {
      include: [
        {
          model: Property,
          include: [
            {
              model: User,
              as: 'owner',
              attributes: ['id', 'nom', 'prenom', 'email', 'telephone', 'photo'],
            },
          ],
        },
        {
          model: Review,
          include: [
            {
              model: User,
              attributes: ['id', 'nom', 'prenom', 'photo'],
            },
          ],
        },
      ],
    });

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: `Listing not found with id of ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      data: listing,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create listing
// @route   POST /api/annonces
// @access  Private
exports.createListing = async (req, res, next) => {
  try {
    // Check if property exists and belongs to user
    const property = await Property.findByPk(req.body.property_id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: `Property not found with id of ${req.body.property_id}`,
      });
    }

    // Make sure user is property owner
    if (property.owner_id !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: `Not authorized to create a listing for this property`,
      });
    }

    const listing = await Listing.create(req.body);

    res.status(201).json({
      success: true,
      data: listing,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update listing
// @route   PUT /api/annonces/:id
// @access  Private
exports.updateListing = async (req, res, next) => {
  try {
    let listing = await Listing.findByPk(req.params.id, {
      include: [
        {
          model: Property,
        },
      ],
    });

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: `Listing not found with id of ${req.params.id}`,
      });
    }

    // Make sure user is property owner
    if (listing.Property.owner_id !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: `Not authorized to update this listing`,
      });
    }

    listing = await listing.update(req.body);

    res.status(200).json({
      success: true,
      data: listing,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete listing
// @route   DELETE /api/annonces/:id
// @access  Private
exports.deleteListing = async (req, res, next) => {
  try {
    const listing = await Listing.findByPk(req.params.id, {
      include: [
        {
          model: Property,
        },
      ],
    });

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: `Listing not found with id of ${req.params.id}`,
      });
    }

    // Make sure user is property owner
    if (listing.Property.owner_id !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: `Not authorized to delete this listing`,
      });
    }

    await listing.destroy();

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (err) {
    next(err);
  }
};