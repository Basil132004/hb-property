const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  const token = req.session?.token || req.headers.authorization?.split(' ')[1];
  if (!token) return res.redirect('/login');
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    req.session.destroy();
    res.redirect('/login');
  }
};

const adminOnly = (req, res, next) => {
  if (req.user?.role !== 'admin') return res.redirect('/dashboard');
  next();
};

module.exports = { protect, adminOnly };
