const express = require('express');
const { protect } = require('../middleware/auth');
const {
  getReviews,
  createReview,
  updateReview,
  deleteReview,
} = require('../controllers/reviewController');

const router = express.Router();

router.route('/:listingId')
  .get(getReviews);

router.use(protect);

router.route('/')
  .post(createReview);

router.route('/:id')
  .put(updateReview)
  .delete(deleteReview);

module.exports = router;