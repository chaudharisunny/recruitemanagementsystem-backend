const JWT = require('jsonwebtoken');

const recruiterCreateToken = (recruiter) => {
  const payload = {
    recruiterId: recruiter._id,
    username: recruiter.username,
    email: recruiter.email,
    role: recruiter.role,
  };

  return JWT.sign(payload, process.env.JWT_SECRET, { expiresIn: '8h' });
};

const recruiterVerifyToken = (req, res, next) => {
  try {
    const authHeader = req.header('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = JWT.verify(token, process.env.JWT_SECRET);

    req.recruiter = { id: decoded.id };   // << Fix
    next();
  } catch (error) {
    console.error('🔴 Token verification error:', error);
    res.status(401).json({ error: 'Invalid or expired token' });
  }
};


module.exports = { recruiterCreateToken, recruiterVerifyToken };
