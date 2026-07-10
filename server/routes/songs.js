const router = require('express').Router();
const Song   = require('../models/Song');
const auth   = require('../middleware/auth');

/* ─────────────────────────────────────────
   PUBLIC ROUTES
───────────────────────────────────────── */

/** GET /api/songs — list all songs (pinned first, then ordered) */
router.get('/', async (req, res) => {
  try {
    const { search, page = 1, limit = 50 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    let query = {};
    let sortOpt = { isPinned: -1, order: 1, createdAt: -1 };

    if (search && search.trim()) {
      // MongoDB full-text search
      query = { $text: { $search: search.trim() } };
      sortOpt = { score: { $meta: 'textScore' }, isPinned: -1 };
    }

    const [songs, total] = await Promise.all([
      Song.find(query, search ? { score: { $meta: 'textScore' } } : {})
          .sort(sortOpt)
          .skip(skip)
          .limit(Number(limit))
          .select('title isPinned order viewCount createdAt'),
      Song.countDocuments(query),
    ]);

    res.json({ songs, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

/** GET /api/songs/:id — single song with full lyrics */
router.get('/:id', async (req, res) => {
  try {
    const song = await Song.findById(req.params.id);
    if (!song) return res.status(404).json({ message: 'Song not found.' });

    // Increment view count (fire-and-forget)
    Song.findByIdAndUpdate(req.params.id, { $inc: { viewCount: 1 } }).exec();

    res.json(song);
  } catch {
    res.status(404).json({ message: 'Song not found.' });
  }
});

/* ─────────────────────────────────────────
   ADMIN ROUTES
───────────────────────────────────────── */

/** POST /api/songs — create new song */
router.post('/', auth, async (req, res) => {
  try {
    const { title, lyrics, isPinned, order } = req.body;

    if (!title || !title.trim()) return res.status(400).json({ message: 'Title is required.' });
    if (!lyrics || !lyrics.trim()) return res.status(400).json({ message: 'Lyrics are required.' });

    // Check duplicate title
    const existing = await Song.findOne({ title: title.trim() });
    if (existing) return res.status(409).json({ message: 'A song with this title already exists.' });

    const song = await Song.create({
      title:    title.trim(),
      lyrics:   lyrics.trim(),
      isPinned: isPinned || false,
      order:    order    || 0,
    });

    res.status(201).json(song);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/** PUT /api/songs/:id — update song */
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, lyrics, isPinned, order } = req.body;
    const update = {};

    if (title   !== undefined) update.title    = title.trim();
    if (lyrics  !== undefined) update.lyrics   = lyrics.trim();
    if (isPinned !== undefined) update.isPinned = isPinned;
    if (order   !== undefined) update.order    = order;

    const song = await Song.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
    if (!song) return res.status(404).json({ message: 'Song not found.' });

    res.json(song);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/** DELETE /api/songs/:id */
router.delete('/:id', auth, async (req, res) => {
  try {
    const song = await Song.findByIdAndDelete(req.params.id);
    if (!song) return res.status(404).json({ message: 'Song not found.' });
    res.json({ message: 'Song deleted.' });
  } catch {
    res.status(500).json({ message: 'Server error.' });
  }
});

/** PUT /api/songs/:id/pin — toggle pin */
router.put('/:id/pin', auth, async (req, res) => {
  try {
    const song = await Song.findById(req.params.id);
    if (!song) return res.status(404).json({ message: 'Song not found.' });
    song.isPinned = !song.isPinned;
    await song.save();
    res.json(song);
  } catch {
    res.status(500).json({ message: 'Server error.' });
  }
});

/** PUT /api/songs/reorder — bulk update sort order */
router.put('/bulk/reorder', auth, async (req, res) => {
  try {
    const { items } = req.body; // [{ id, order }]
    if (!Array.isArray(items)) return res.status(400).json({ message: 'Items array required.' });

    await Promise.all(
      items.map(({ id, order }) => Song.findByIdAndUpdate(id, { order }))
    );
    res.json({ message: 'Order updated.' });
  } catch {
    res.status(500).json({ message: 'Server error.' });
  }
});

module.exports = router;
