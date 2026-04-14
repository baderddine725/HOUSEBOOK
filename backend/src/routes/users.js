const express = require('express');
const { protect } = require('../middleware/auth');
const { updateProfile } = require('../controllers/userController');

const router = express.Router();

router.use(protect);

router.route('/profile')
  .put(updateProfile);

module.exports = router;