const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('../models/User');

dotenv.config();

const createAdmin = async () => {
  await mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  
  const adminEmail = process.env.ADMIN_EMAIL;
  let admin = await User.findOne({ email: adminEmail });
  if (admin) {
    console.log("Admin already exists");
    process.exit(0);
  }
  
  admin = new User({
    firstName: "Admin",
    lastName: "User",
    email: adminEmail,
    phone: "",
    password: "admin123", // Default password (change this later)
    dob: new Date(),
    major: "",
    residence: "",
    role: "admin",
    status: "approved"
  });
  
  const salt = await bcrypt.genSalt(10);
  admin.password = await bcrypt.hash(admin.password, salt);
  
  await admin.save();
  console.log("Admin user created");
  process.exit(0);
};

createAdmin();
