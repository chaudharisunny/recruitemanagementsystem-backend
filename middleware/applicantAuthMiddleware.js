const JWT = require('jsonwebtoken');

const applicantCreateToken = (applicant) => {
  const payload = {
    applicantId: applicant._id,
    username: applicant.username,
    email: applicant.email,
    role: applicant.role,
  };

  return JWT.sign(payload, process.env.JWT_SECRET, { expiresIn: '8h' });
};

const applicantVerifyToken = (req, res, next) => {
  try {
    const authHeader = req.header('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = JWT.verify(token, process.env.JWT_SECRET);

    req.applicant = decoded; 
    next();
  } catch (error) {
    console.error(' Token verification error:', error);
    res.status(401).json({ error: 'Invalid or expired token' });
  }
};

module.exports = { applicantCreateToken, applicantVerifyToken };
