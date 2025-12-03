const mongoose = require("mongoose");

const PedidoSchema = new mongoose.Schema({
  modelo: { type: String, required: true },
  largura: { type: Number, required: true },
  altura: { type: Number, required: true },
  cor: { type: String, required: true },
  cliente: { type: String, required: true },
  telefone: { type: String },
  data: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Pedido", PedidoSchema);
