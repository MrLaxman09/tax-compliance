const jwt = require('jsonwebtoken');

const generateToken = (user) =>
  jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET || 'development-secret',
    {
      expiresIn: '7d',
    },
  );

module.exports = generateToken;
