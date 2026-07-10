const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
  imageUrl:    { type: String, required: true },   // direct image URL (Cloudinary or any CDN)
  title:       { type: String, trim: true },
  description: { type: String, trim: true },
  order:       { type: Number, default: 0 },
}, { timestamps: true });

gallerySchema.index({ order: 1, createdAt: -1 });

module.exports = mongoose.model('Gallery', gallerySchema);
