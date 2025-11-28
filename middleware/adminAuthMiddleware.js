const JWT = require('jsonwebtoken');

const adminCreateToken = (admin) => {
  const payload = {
    recruiterId: admin._id,
    username: admin.username,
    email: admin.email,
    role: admin.role,
  };

  return JWT.sign(payload, process.env.JWT_SECRET, { expiresIn: '8h' });
};

const adminVerifyToken = (req, res, next) => {
  try {
    const authHeader = req.header('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = JWT.verify(token, process.env.JWT_SECRET);

    req.admin = decoded; // make decoded payload available in controller
    next();
  } catch (error) {
    console.error('🔴 Token verification error:', error);
    res.status(401).json({ error: 'Invalid or expired token' });
  }
};

module.exports = { adminCreateToken, adminVerifyToken };
