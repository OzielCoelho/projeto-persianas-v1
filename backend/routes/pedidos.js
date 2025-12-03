const express = require("express");
const router = express.Router({ mergeParams: true });
const Pedido = require("../models/pedido");

//  Criar novo pedido
router.post("/", async (req, res) => {
  try {
    // Validação básica e sanitização
    const { modelo, largura, altura, cor, cliente, telefone } = req.body || {};

    const errors = [];
    if (!modelo || typeof modelo !== 'string' || modelo.trim().length < 2) errors.push('modelo inválido');

    const l = Number(largura);
    const a = Number(altura);
    if (Number.isNaN(l) || l <= 0) errors.push('largura inválida');
    if (Number.isNaN(a) || a <= 0) errors.push('altura inválida');

    if (!cor || typeof cor !== 'string') errors.push('cor inválida');
    if (!cliente || typeof cliente !== 'string' || cliente.trim().length < 2) errors.push('cliente inválido');

    if (errors.length > 0) {
      return res.status(400).json({ erro: 'Dados inválidos', detalhes: errors });
    }

    // sanitizar telefone (apenas dígitos)
    const tel = (telefone || '').toString().replace(/\D/g, '');

    const novoPedido = new Pedido({
      modelo: modelo.trim(),
      largura: l,
      altura: a,
      cor: cor.trim(),
      cliente: cliente.trim(),
      telefone: tel,
    });

    await novoPedido.save();
    res.status(201).json(novoPedido);
  } catch (err) {
    console.error("Erro ao criar pedido:", err);
    res.status(500).json({ erro: "Erro ao criar pedido" });
  }
});

//  Listar todos os pedidos
router.get("/", async (req, res) => {
  try {
    const pedidos = await Pedido.find();
    res.json(pedidos);
  } catch (err) {
    console.error("Erro ao listar pedidos:", err);
    res.status(500).json({ erro: "Erro ao listar pedidos" });
  }
});

// Obter pedido por id
router.get('/:id', async (req, res) => {
  try {
    const pedido = await Pedido.findById(req.params.id);
    if (!pedido) return res.status(404).json({ erro: 'Pedido não encontrado' });
    res.json(pedido);
  } catch (err) {
    console.error('Erro ao buscar pedido:', err);
    res.status(500).json({ erro: 'Erro ao buscar pedido' });
  }
});

module.exports = router;
