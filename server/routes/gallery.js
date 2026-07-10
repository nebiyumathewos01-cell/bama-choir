const router  = require('express').Router();
const Gallery = require('../models/Gallery');
const auth    = require('../middleware/auth');

/* ─────────────────────────────────────────
   PUBLIC
───────────────────────────────────────── */

/** GET /api/gallery */
router.get('/', async (req, res) => {
  try {
    const items = await Gallery.find().sort({ order: 1, createdAt: -1 });
    res.json(items);
  } catch {
    res.status(500).json({ message: 'Server error.' });
  }
});

/* ─────────────────────────────────────────
   ADMIN
───────────────────────────────────────── */

/** POST /api/gallery */
router.post('/', auth, async (req, res) => {
  try {
    const { imageUrl, title, description, order } = req.body;
    if (!imageUrl) return res.status(400).json({ message: 'Image URL is required.' });

    const item = await Gallery.create({ imageUrl, title, description, order: order || 0 });
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/** PUT /api/gallery/:id */
router.put('/:id', auth, async (req, res) => {
  try {
    const { imageUrl, title, description, order } = req.body;
    const update = {};
    if (imageUrl    !== undefined) update.imageUrl    = imageUrl;
    if (title       !== undefined) update.title       = title;
    if (description !== undefined) update.description = description;
    if (order       !== undefined) update.order       = order;

    const item = await Gallery.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!item) return res.status(404).json({ message: 'Image not found.' });
    res.json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/** DELETE /api/gallery/:id */
router.delete('/:id', auth, async (req, res) => {
  try {
    const item = await Gallery.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Image not found.' });
    res.json({ message: 'Image deleted.' });
  } catch {
    res.status(500).json({ message: 'Server error.' });
  }
});

module.exports = router;
