// server/routes/users.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

router.get('/', auth, async (req, res) => {
  try {
    const users = await User.find({ status: 'approved' })
      // expose only the safe fields needed by the UI
      .select(
        'firstName lastName email department residentialHall address.city address.state address.country'
      )
      .lean();
    res.json(users);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
