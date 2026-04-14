const { Review, Listing, User } = require('../models');

// @desc    Get all reviews for a listing
// @route   GET /api/commentaires/:listingId
// @access  Public
exports.getReviews = async (req, res, next) => {
  try {
    const reviews = await Review.findAll({
      where: { listing_id: req.params.listingId },
      include: [
        {
          model: User,
          attributes: ['id', 'nom', 'prenom', 'photo'],
        },
      ],
      order: [['date_creation', 'DESC']],
    });

    res.status(200).json({
      success: true,
      count: reviews.length,
      data: reviews,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create review
// @route   POST /api/commentaires
// @access  Private
exports.createReview = async (req, res, next) => {
  try {
    // Check if listing exists
    const listing = await Listing.findByPk(req.body.listing_id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: `Listing not found with id of ${req.body.listing_id}`,
      });
    }

    // Check if user has already reviewed this listing
    const existingReview = await Review.findOne({
      where: {
        user_id: req.user.id,
        listing_id: req.body.listing_id,
      },
    });

    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: `You have already reviewed this listing`,
      });
    }

    // Create review
    const review = await Review.create({
      user_id: req.user.id,
      listing_id: req.body.listing_id,
      note: req.body.note,
      commentaire: req.body.commentaire,
    });

    // Fetch the created review with user info
    const newReview = await Review.findByPk(review.id, {
      include: [
        {
          model: User,
          attributes: ['id', 'nom', 'prenom', 'photo'],
        },
      ],
    });

    res.status(201).json({
      success: true,
      data: newReview,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update review
// @route   PUT /api/commentaires/:id
// @access  Private
exports.updateReview = async (req, res, next) => {
  try {
    let review = await Review.findByPk(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: `Review not found with id of ${req.params.id}`,
      });
    }

    // Make sure user is the review author
    if (review.user_id !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: `Not authorized to update this review`,
      });
    }

    review = await review.update(req.body);

    // Fetch the updated review with user info
    const updatedReview = await Review.findByPk(review.id, {
      include: [
        {
          model: User,
          attributes: ['id', 'nom', 'prenom', 'photo'],
        },
      ],
    });

    res.status(200).json({
      success: true,
      data: updatedReview,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete review
// @route   DELETE /api/commentaires/:id
// @access  Private
exports.deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findByPk(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: `Review not found with id of ${req.params.id}`,
      });
    }

    // Make sure user is the review author
    if (review.user_id !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: `Not authorized to delete this review`,
      });
    }

    await review.destroy();

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (err) {
    next(err);
  }
};