// middleware/sessionAuth.js
const sessionAuth = (role) => (req, res, next) => {
  if (!req.session.user || req.session.user.role !== role) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  next();
};

const applicantDashboard = (req, res) => {
  res.json({
    message: `Welcome ${req.session.user.username}`,
    user: req.session.user,
  });
};

module.exports = { sessionAuth, applicantDashboard };
