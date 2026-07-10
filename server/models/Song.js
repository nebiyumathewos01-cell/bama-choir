const mongoose = require('mongoose');

const songSchema = new mongoose.Schema({
  title:     { type: String, required: true, trim: true },
  lyrics:    { type: String, required: true },
  isPinned:  { type: Boolean, default: false },   // pinned songs appear at top
  order:     { type: Number, default: 0 },         // manual sort order
  viewCount: { type: Number, default: 0 },         // track popularity
}, { timestamps: true });

// Full-text search index on title and lyrics
songSchema.index({ title: 'text', lyrics: 'text' });

// Sort: pinned first, then by order, then newest
songSchema.index({ isPinned: -1, order: 1, createdAt: -1 });

module.exports = mongoose.model('Song', songSchema);
