const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user');

// registro
router.post('/register', async (req, res) => {
  try {
  const { name, email, password, phone, cpfCnpj, birthDate } = req.body;
  if (!name || !email || !password || !birthDate) return res.status(400).json({ error: 'Campos faltando: name, email, password e birthDate são obrigatórios' });
    // validação mínima de senha
    if (password.length < 6) return res.status(400).json({ error: 'Senha deve ter ao menos 6 caracteres' });
    // validação de birthDate
    const bd = new Date(birthDate);
    if (isNaN(bd.getTime())) return res.status(400).json({ error: 'Data de nascimento inválida' });
    const now = new Date();
    if (bd > now) return res.status(400).json({ error: 'Data de nascimento não pode ser no futuro' });
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ error: 'Email já cadastrado' });
    const hash = await bcrypt.hash(password, 10);
    const userData = { name, email, password: hash };
    if (phone) userData.phone = phone;
    if (cpfCnpj) userData.cpfCnpj = cpfCnpj;
  userData.birthDate = new Date(birthDate);
    const user = new User(userData);
    await user.save();
    res.status(201).json({ id: user._id, name: user.name, email: user.email });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro no servidor' });
  }
});

// login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Campos faltando' });
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: 'Credenciais inválidas' });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Credenciais inválidas' });
    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro no servidor' });
  }
});

module.exports = router;
