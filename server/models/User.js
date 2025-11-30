// server/models/User.js
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName:  { type: String, required: true },
  email:     { type: String, required: true, unique: true },
  phone:     String,
  password:  { type: String, required: true },
  dob:       Date,
  department: String,  // Changed from 'major' to 'department'
  graduationYear: Number,
  gradNotApplicable: { type: Boolean, default: false },

  // Address fields as nested object to match frontend expectations
  address: {
    street: String,
    aptSuite: String,
    city: String,
    state: String,
    postalCode: String,
    country: String
  },

  // Residential Hall
  residentialHall: {
    type: String,
    enum: [
      "Ladies Hall",
      "Sher-E-Bangla Hall",
      "Titumir Hall",
      "Suhrawardy Hall",
      "M A Rashid Hall",
      "Shaheed Smriti Hall",
      "Ahsanullah West Hall",
      "Ahsanullah North Hall",
      "Nazrul Islam Hall"
    ]
  },

  role: {
    type: String,
    enum: ['general', 'registered', 'lifetime', 'admin'],
    default: 'general'
  },
  status: { type: String, default: 'pending' },

  // Payment tracking
  paymentInfo: {
    lastPaymentDate: Date,
    nextPaymentDue: Date,
    paymentHistory: [{
      date: Date,
      amount: Number,
      method: String,
      note: String
    }]
  }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
