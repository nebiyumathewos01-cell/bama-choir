const router   = require('express').Router();
const multer   = require('multer');
const Gallery  = require('../models/Gallery');
const auth     = require('../middleware/auth');
const { uploadToCloudinary, deleteFromCloudinary } = require('../middleware/upload');

// Use memory storage — no temp files on disk
const upload = multer({
  storage: multer.memoryStorage(),
  limits:  { fileSize: 10 * 1024 * 1024 }, // 10 MB max
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Only image files are allowed.'));
  },
});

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

/**
 * POST /api/gallery
 * Accepts either:
 *   - multipart/form-data with `image` file field  → upload to Cloudinary
 *   - application/json with `imageUrl` string      → use URL directly
 */
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    let imageUrl = '';

    if (req.file) {
      // File upload — send to Cloudinary
      imageUrl = await uploadToCloudinary(req.file.buffer);
    } else if (req.body.imageUrl) {
      // Direct URL fallback
      imageUrl = req.body.imageUrl;
    } else {
      return res.status(400).json({ message: 'Image file or URL is required.' });
    }

    const { title, description, order } = req.body;
    const item = await Gallery.create({
      imageUrl,
      title:       title       || '',
      description: description || '',
      order:       Number(order) || 0,
    });

    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/** PUT /api/gallery/:id — update metadata or replace image */
router.put('/:id', auth, upload.single('image'), async (req, res) => {
  try {
    const item = await Gallery.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Image not found.' });

    const update = {};

    if (req.file) {
      // New file uploaded — delete old from Cloudinary, upload new
      await deleteFromCloudinary(item.imageUrl);
      update.imageUrl = await uploadToCloudinary(req.file.buffer);
    } else if (req.body.imageUrl) {
      update.imageUrl = req.body.imageUrl;
    }

    if (req.body.title       !== undefined) update.title       = req.body.title;
    if (req.body.description !== undefined) update.description = req.body.description;
    if (req.body.order       !== undefined) update.order       = Number(req.body.order);

    const updated = await Gallery.findByIdAndUpdate(req.params.id, update, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/** DELETE /api/gallery/:id */
router.delete('/:id', auth, async (req, res) => {
  try {
    const item = await Gallery.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Image not found.' });

    // Remove from Cloudinary too
    await deleteFromCloudinary(item.imageUrl);

    res.json({ message: 'Image deleted.' });
  } catch {
    res.status(500).json({ message: 'Server error.' });
  }
});

module.exports = router;
