require('dotenv').config();
const express   = require('express');
const cors      = require('cors');
const helmet    = require('helmet');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
const morgan    = require('morgan');
const mongoose  = require('mongoose');
const bcrypt    = require('bcryptjs');

const app = express();

/* ── Security ── */
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL || '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

/* ── Performance ── */
app.use(compression());

/* ── Rate limiting ── */
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 200,
  message: { message: 'Too many requests. Please try again later.' },
});
app.use('/api/', limiter);

/* ── Auth routes get stricter limit ── */
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { message: 'Too many login attempts. Try again in 15 minutes.' },
});
app.use('/api/auth/login', authLimiter);

/* ── Body parsing ── */
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));

/* ── Logging (dev only) ── */
if (process.env.NODE_ENV !== 'production') app.use(morgan('dev'));

/* ── Routes ── */
app.use('/api/auth',    require('./routes/auth'));
app.use('/api/songs',   require('./routes/songs'));
app.use('/api/gallery', require('./routes/gallery'));

app.get('/', (req, res) =>
  res.json({ message: 'Bama Choir API is running.', version: '1.0.0' })
);

/* ── 404 handler ── */
app.use((req, res) => res.status(404).json({ message: 'Route not found.' }));

/* ── Global error handler ── */
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong.' });
});

/* ── Connect DB then start ── */
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('✅ MongoDB connected');
    await seedAdmin();
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  });

/** Seed admin user from .env on first run */
async function seedAdmin() {
  const Admin = require('./models/Admin');
  const password = process.env.ADMIN_PASSWORD || 'Bama1234';
  const hashed   = await bcrypt.hash(password, 12);

  await Admin.findOneAndUpdate(
    { username: 'admin' },
    { username: 'admin', password: hashed, role: 'admin' },
    { upsert: true, new: true }
  );
  console.log('✅ Admin user synced — username: admin');
}
