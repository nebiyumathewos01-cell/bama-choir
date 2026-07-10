const jwt = require('jsonwebtoken');

/**
 * JWT auth middleware — attaches decoded payload to req.admin
 */
const auth = (req, res, next) => {
  const header = req.headers['authorization'];
  const token  = header && header.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }

  try {
    req.admin = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(403).json({ message: 'Invalid or expired token.' });
  }
};

module.exports = auth;
