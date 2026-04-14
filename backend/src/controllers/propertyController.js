const { Property, User } = require('../models');

// @desc    Get all properties
// @route   GET /api/properties
// @access  Public
exports.getProperties = async (req, res, next) => {
  try {
    const properties = await Property.findAll({
      include: [
        {
          model: User,
          as: 'owner',
          attributes: ['id', 'nom', 'prenom', 'email'],
        },
      ],
    });

    res.status(200).json({
      success: true,
      count: properties.length,
      data: properties,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single property
// @route   GET /api/properties/:id
// @access  Public
exports.getProperty = async (req, res, next) => {
  try {
    const property = await Property.findByPk(req.params.id, {
      include: [
        {
          model: User,
          as: 'owner',
          attributes: ['id', 'nom', 'prenom', 'email', 'telephone'],
        },
      ],
    });

    if (!property) {
      return res.status(404).json({
        success: false,
        message: `Property not found with id of ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      data: property,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create property
// @route   POST /api/properties
// @access  Private
exports.createProperty = async (req, res, next) => {
  try {
    // Add owner to req.body
    req.body.owner_id = req.user.id;

    // Handle photos
    if (req.files && req.files.length > 0) {
      req.body.photos = req.files.map(file => `/uploads/${file.filename}`);
    }

    const property = await Property.create(req.body);

    res.status(201).json({
      success: true,
      data: property,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update property
// @route   PUT /api/properties/:id
// @access  Private
exports.updateProperty = async (req, res, next) => {
  try {
    let property = await Property.findByPk(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: `Property not found with id of ${req.params.id}`,
      });
    }

    // Make sure user is property owner
    if (property.owner_id !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: `Not authorized to update this property`,
      });
    }

    // Handle photos
    if (req.files && req.files.length > 0) {
      const newPhotos = req.files.map(file => `/uploads/${file.filename}`);
      req.body.photos = [...(property.photos || []), ...newPhotos];
    }

    property = await property.update(req.body);

    res.status(200).json({
      success: true,
      data: property,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete property
// @route   DELETE /api/properties/:id
// @access  Private
exports.deleteProperty = async (req, res, next) => {
  try {
    const property = await Property.findByPk(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: `Property not found with id of ${req.params.id}`,
      });
    }

    // Make sure user is property owner
    if (property.owner_id !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: `Not authorized to delete this property`,
      });
    }

    await property.destroy();

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (err) {
    next(err);
  }
};