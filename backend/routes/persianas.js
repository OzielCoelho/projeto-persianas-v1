const express = require("express");
const router = express.Router({ mergeParams: true });
const Persiana = require("../models/persiana");
const multer = require('multer');
const path = require('path');

// configurar storage do multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const safeName = file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_');
    cb(null, uniqueSuffix + '-' + safeName);
  }
});

// aceitar apenas imagens e limitar tamanho a 5MB
const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith('image/')) return cb(null, true);
    cb(new Error('Apenas imagens são permitidas'));
  }
});

// Criar nova persiana (aceita multipart/form-data com campo 'imagem')
router.post("/", upload.single('imagem'), async (req, res) => {
  try {
    const data = req.body || {};
    if (req.file) {
      // salvar apenas o nome do arquivo no campo imagem
      data.imagem = req.file.filename;
    }
    const novaPersiana = new Persiana(data);
    await novaPersiana.save();
    res.status(201).json(novaPersiana);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: "Erro ao criar persiana" });
  }
});

// Listar todas
router.get("/", async (req, res) => {
  try {
    const lista = await Persiana.find();
    res.json(lista);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao listar persianas" });
  }
});

// Obter persiana por id
router.get("/:id", async (req, res) => {
  try {
    const persiana = await Persiana.findById(req.params.id);
    if (!persiana) return res.status(404).json({ erro: "Persiana não encontrada" });
    res.json(persiana);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao buscar persiana" });
  }
});

module.exports = router;
