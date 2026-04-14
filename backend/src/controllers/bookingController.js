const { Booking, Listing, Property, User } = require('../models');
const { Op } = require('sequelize');

// @desc    Get all bookings for a user
// @route   GET /api/offres
// @access  Private
exports.getBookings = async (req, res, next) => {
  try {
    let query = {
      include: [
        {
          model: Listing,
          include: [
            {
              model: Property,
            },
          ],
        },
      ],
    };

    // If user is a tenant, get their bookings
    if (req.user.role === 'tenant') {
      query.where = { tenant_id: req.user.id };
    } 
    // If user is an owner, get bookings for their properties
    else if (req.user.role === 'owner') {
      query.include[0].include[0].where = { owner_id: req.user.id };
    }

    const bookings = await Booking.findAll(query);

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single booking
// @route   GET /api/offres/:id
// @access  Private
exports.getBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findByPk(req.params.id, {
      include: [
        {
          model: Listing,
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
          ],
        },
        {
          model: User,
          as: 'tenant',
          attributes: ['id', 'nom', 'prenom', 'email'],
        },
      ],
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: `Booking not found with id of ${req.params.id}`,
      });
    }

    // Make sure user is either the tenant or the property owner
    if (
      booking.tenant_id !== req.user.id &&
      booking.Listing.Property.owner_id !== req.user.id
    ) {
      return res.status(401).json({
        success: false,
        message: `Not authorized to access this booking`,
      });
    }

    res.status(200).json({
      success: true,
      data: booking,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create booking
// @route   POST /api/offres
// @access  Private
exports.createBooking = async (req, res, next) => {
  try {
    // Check if listing exists
    const listing = await Listing.findByPk(req.body.listing_id, {
      include: [
        {
          model: Property,
        },
      ],
    });

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: `Listing not found with id of ${req.body.listing_id}`,
      });
    }

    // Check if listing is active
    if (listing.statut !== 'active') {
      return res.status(400).json({
        success: false,
        message: `This listing is not available for booking`,
      });
    }

    // Check if dates are available
    const existingBookings = await Booking.findAll({
      where: {
        listing_id: req.body.listing_id,
        statut: { [Op.in]: ['pending', 'accepted'] },
        [Op.or]: [
          {
            date_debut: {
              [Op.between]: [req.body.date_debut, req.body.date_fin],
            },
          },
          {
            date_fin: {
              [Op.between]: [req.body.date_debut, req.body.date_fin],
            },
          },
          {
            [Op.and]: [
              {
                date_debut: {
                  [Op.lte]: req.body.date_debut,
                },
              },
              {
                date_fin: {
                  [Op.gte]: req.body.date_fin,
                },
              },
            ],
          },
        ],
      },
    });

    if (existingBookings.length > 0) {
      return res.status(400).json({
        success: false,
        message: `These dates are not available for this property`,
      });
    }

    // Create booking
    const booking = await Booking.create({
      tenant_id: req.user.id,
      listing_id: req.body.listing_id,
      date_debut: req.body.date_debut,
      date_fin: req.body.date_fin,
      message: req.body.message,
    });

    // Fetch the created booking with all associations
    const newBooking = await Booking.findByPk(booking.id, {
      include: [
        {
          model: Listing,
          include: [
            {
              model: Property,
            },
          ],
        },
      ],
    });

    res.status(201).json({
      success: true,
      data: newBooking,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update booking status
// @route   PUT /api/offres/:id
// @access  Private
exports.updateBooking = async (req, res, next) => {
  try {
    let booking = await Booking.findByPk(req.params.id, {
      include: [
        {
          model: Listing,
          include: [
            {
              model: Property,
            },
          ],
        },
      ],
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: `Booking not found with id of ${req.params.id}`,
      });
    }

    // Make sure user is either the tenant or the property owner
    if (
      booking.tenant_id !== req.user.id &&
      booking.Listing.Property.owner_id !== req.user.id
    ) {
      return res.status(401).json({
        success: false,
        message: `Not authorized to update this booking`,
      });
    }

    // Only owners can accept or reject bookings
    if (
      (req.body.statut === 'accepted' || req.body.statut === 'rejected') &&
      booking.Listing.Property.owner_id !== req.user.id
    ) {
      return res.status(401).json({
        success: false,
        message: `Only property owners can ${req.body.statut} bookings`,
      });
    }

    // Only tenants can cancel bookings
    if (
      req.body.statut === 'cancelled' &&
      booking.tenant_id !== req.user.id
    ) {
      return res.status(401).json({
        success: false,
        message: `Only tenants can cancel bookings`,
      });
    }

    booking = await booking.update(req.body);

    res.status(200).json({
      success: true,
      data: booking,
    });
  } catch (err) {
    next(err);
  }
};