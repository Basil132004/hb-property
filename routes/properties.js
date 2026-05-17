const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { Property } = require('../models');
const { protect, adminOnly } = require('../middleware/auth');

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = 'public/uploads';
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + Math.round(Math.random() * 1e9) + path.extname(file.originalname));
  }
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

// Get all properties (user)
router.get('/', protect, async (req, res) => {
  try {
    const { type, category, city, search } = req.query;
    let filter = { isAvailable: true };
    if (type) filter.type = type;
    if (category) filter.category = category;
    if (city) filter.city = new RegExp(city, 'i');
    if (search) filter.$or = [
      { title: new RegExp(search, 'i') },
      { location: new RegExp(search, 'i') },
      { city: new RegExp(search, 'i') }
    ];
    const properties = await Property.find(filter).sort({ isFeatured: -1, createdAt: -1 });
    res.json({ success: true, properties });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
});

// Get all properties (admin - includes unavailable)
router.get('/admin/all', protect, adminOnly, async (req, res) => {
  try {
    const properties = await Property.find().sort({ createdAt: -1 });
    res.json({ success: true, properties });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
});

// Get single property
router.get('/:id', protect, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.json({ success: false, message: 'Property not found' });
    res.json({ success: true, property });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
});

// Add property (admin)
router.post('/', protect, adminOnly, upload.array('images', 10), async (req, res) => {
  try {
    const { title, description, type, category, price, priceUnit, priceLabel, commission, commissionNote, location, city, area, bedrooms, bathrooms, features, isFeatured } = req.body;
    const images = req.files ? req.files.map(f => '/uploads/' + f.filename) : [];
    const property = await Property.create({
      title, description, type, category,
      price: Number(price), priceUnit, priceLabel,
      commission: Number(commission), commissionNote,
      location, city, area,
      bedrooms: Number(bedrooms) || 0,
      bathrooms: Number(bathrooms) || 0,
      features: features ? features.split(',').map(f => f.trim()) : [],
      images,
      isFeatured: isFeatured === 'true'
    });
    res.json({ success: true, property });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
});

// Update property (admin)
router.put('/:id', protect, adminOnly, upload.array('images', 10), async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.json({ success: false, message: 'Not found' });
    const updates = { ...req.body, updatedAt: Date.now() };
    if (req.files && req.files.length > 0) {
      updates.images = [...property.images, ...req.files.map(f => '/uploads/' + f.filename)];
    }
    if (updates.features && typeof updates.features === 'string') {
      updates.features = updates.features.split(',').map(f => f.trim());
    }
    updates.price = Number(updates.price);
    updates.commission = Number(updates.commission);
    updates.bedrooms = Number(updates.bedrooms) || 0;
    updates.bathrooms = Number(updates.bathrooms) || 0;
    updates.isFeatured = updates.isFeatured === 'true';
    updates.isAvailable = updates.isAvailable === 'true';
    const updated = await Property.findByIdAndUpdate(req.params.id, updates, { new: true });
    res.json({ success: true, property: updated });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
});

// Delete property (admin)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await Property.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
});

module.exports = router;
