const mongoose = require("mongoose");

const PersianaSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  descricao: { type: String },
  preco: { type: Number, required: true },
  imagem: { type: String },
});

module.exports = mongoose.model("Persiana", PersianaSchema);
