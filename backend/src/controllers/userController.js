const { User } = require('../models');

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
exports.updateProfile = async (req, res, next) => {
  try {
    const fieldsToUpdate = {
      nom: req.body.nom,
      prenom: req.body.prenom,
      telephone: req.body.telephone,
    };

    const user = await User.update(fieldsToUpdate, {
      where: { id: req.user.id },
      returning: true,
    });

    res.status(200).json({
      success: true,
      data: user[1][0],
    });
  } catch (err) {
    next(err);
  }
};