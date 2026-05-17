require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const cors = require('cors');
const path = require('path');
const { User } = require('./models');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 7 * 24 * 60 * 60 * 1000 }
}));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/properties', require('./routes/properties'));

// Session check endpoint
app.get('/api/me', (req, res) => {
  if (req.session?.user) {
    res.json({ success: true, user: req.session.user });
  } else {
    res.json({ success: false });
  }
});

// Page routes
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.get('/login', (req, res) => res.sendFile(path.join(__dirname, 'public', 'login.html')));
app.get('/register', (req, res) => res.sendFile(path.join(__dirname, 'public', 'register.html')));
app.get('/dashboard', (req, res) => res.sendFile(path.join(__dirname, 'public', 'dashboard.html')));
app.get('/admin', (req, res) => res.sendFile(path.join(__dirname, 'public', 'admin.html')));
app.get('/property/:id', (req, res) => res.sendFile(path.join(__dirname, 'public', 'property.html')));

// Connect MongoDB & start server
const PORT = process.env.PORT || 3000;

async function seedAdmin() {
  try {
    const admin = await User.findOne({ role: 'admin' });
    if (!admin) {
      const bcrypt = require('bcryptjs');
      const hashed = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12);
      await User.collection.insertOne({
        name: 'H&B Admin',
        email: process.env.ADMIN_EMAIL,
        password: hashed,
        role: 'admin',
        createdAt: new Date()
      });
      console.log('✅ Admin account created');
    }
  } catch (err) {
    console.error('Seed error:', err.message);
  }
}

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('✅ MongoDB connected');
    await seedAdmin();
    app.listen(PORT, () => console.log(`🏠 H&B Property Server running on http://localhost:${PORT}`));
  })
  .catch(err => console.error('❌ MongoDB error:', err.message));
