const express = require('express');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');
const {
  getProperties,
  getProperty,
  createProperty,
  updateProperty,
  deleteProperty,
} = require('../controllers/propertyController');

const router = express.Router();

router.route('/')
  .get(getProperties)
  .post(protect, upload.array('photos', 10), createProperty);

router.route('/:id')
  .get(getProperty)
  .put(protect, upload.array('photos', 10), updateProperty)
  .delete(protect, deleteProperty);

module.exports = router;