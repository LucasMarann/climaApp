const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { Op } = require('sequelize');

// ROTA /users
router.post('/', async (req, res) => {
  try {
    const { name, email, city } = req.body;
    const user = await User.create({ name, email, city });
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ROTA /users?name=&email=
router.get('/', async (req, res) => {
  const { name, email } = req.query;
  const where = {};
  if (name) where.name = { [Op.iLike]: `%${name}%` };
  if (email) where.email = { [Op.iLike]: `%${email}%` };
  const users = await User.findAll({ where, order: [['createdAt', 'DESC']] });
  res.json(users);
});

// ROTA /users/:id
router.get('/:id', async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });
  res.json(user);
});

module.exports = router;
