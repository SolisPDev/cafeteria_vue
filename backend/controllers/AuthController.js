const { User } = require('../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const SECRET_KEY = process.env.JWT_SECRET || 'super_secret_key';

exports.register = async (req, res) => {
  try {
    const { name, email, password, room_id, ext } = req.body;
    let photo = null;
    if (req.file) {
      photo = req.file.path;
    }

    // Check if user exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: { email: ['Email already exists'] } });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      room_id,
      ext,
      photo
    });

    res.json({ status: 'success', data: user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id, email: user.email, isAdmin: user.isAdmin }, SECRET_KEY, { expiresIn: '1d' });
    
    // Frontend expects: { user: {..., token: '...'} } or just the user object.
    // The frontend code: const token = JSON.parse(localStorage.getItem("user"));
    // So the response should contain token and user fields
    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin ? 1 : 0,
      token: token
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
