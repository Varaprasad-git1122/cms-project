// src/controllers/auth.controller.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../config/prisma');

async function login(req, res) {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(401).json({ error: 'Invalid email or password' });

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) return res.status(401).json({ error: 'Invalid email or password' });

  const token = jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

  res.cookie('access_token', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: false, // set true once you're on HTTPS in production
    maxAge: 24 * 60 * 60 * 1000,
  });

  res.json({ user: { id: user.id, email: user.email, name: user.name, role: user.role } });
}

async function logout(req, res) {
  res.clearCookie('access_token');
  res.json({ message: 'Logged out' });
}

async function me(req, res) {
  const user = await prisma.user.findUnique({ where: { id: req.user.id } });
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json({ user: { id: user.id, email: user.email, name: user.name, role: user.role } });
}

module.exports = { login, logout, me };