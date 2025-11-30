// server/routes/auth.js

const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');

// POST /api/auth/register
router.post('/register', async (req, res) => {
  const {
    firstName,
    lastName,
    email,
    phone,
    password,
    dob,
    department,
    graduationYear,
    gradNotApplicable,
    role,
    address,
    residentialHall
  } = req.body;

  try {
    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ msg: 'User already exists' });
    }

    // General members are auto-approved, others need payment confirmation
    const userStatus = role === 'general' ? 'approved' : 'pending';

    // Create new user
    user = new User({
      firstName,
      lastName,
      email,
      phone,
      password,
      dob,
      department,
      graduationYear,
      gradNotApplicable,
      address,
      residentialHall,
      role,
      status: userStatus
    });

    // Hash password
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    await user.save();

    // Only send email to admin for registered/lifetime members who need payment
    if (role !== 'general') {
      const transporter = nodemailer.createTransport({
        service: 'gmail', // Adjust if using another email service
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.ADMIN_EMAIL,
        subject: 'New Membership Registration - Payment Confirmation Required',
        text: `New user registration requiring payment confirmation:
Name: ${firstName} ${lastName}
Email: ${email}
Phone: ${phone}
DOB: ${dob}
Department: ${department || 'N/A'}
Graduation Year: ${gradNotApplicable ? 'N/A' : graduationYear}
Residential Hall: ${residentialHall || 'N/A'}
Membership Type: ${role === 'registered' ? 'Registered Member' : 'Lifetime Member'}

Address:
  Street: ${address?.street || 'N/A'}
  Apt/Suite: ${address?.aptSuite || 'N/A'}
  City: ${address?.city || 'N/A'}
  State: ${address?.state || 'N/A'}
  Postal Code: ${address?.postalCode || 'N/A'}
  Country: ${address?.country || 'N/A'}

Please confirm payment before activating this account.`
      };

      transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
          console.error('Error sending mail', error);
        } else {
          console.log('Email sent: ' + info.response);
        }
      });
    }

    // Different response messages based on membership type
    const responseMsg = role === 'general'
      ? 'Registration successful! Your account is now active. You can log in immediately.'
      : 'Registration successful. Please complete payment to activate your account.';

    res
      .status(200)
      .json({
        msg: responseMsg,
        isGeneralMember: role === 'general'
      });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    // Find user
    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: 'Invalid Email' });
    }

    // Ensure account is approved
    if (user.status !== 'approved') {
      return res
        .status(400)
        .json({ msg: 'Account not activated yet. Please complete payment.' });
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: 'Incorrect Password' });
    }

    // Create JWT payload
    const payload = {
      user: {
        id: user.id,
        role: user.role
      }
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '1h' },
      (err, token) => {
        if (err) throw err;
        res.json({ token });
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
