import React, { useState } from "react";
import Footer from "../components/Footer";
import api from "../services/api";
import "../index.css";

function SobMedida() {
  const [formData, setFormData] = useState({
    modelo: "",
    medidas: "",
    nome: "",
    telefone: "",
    cor: "",
  });
  const [formErrors, setFormErrors] = useState({});
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'telefone') {
      // máscara simples: remove não dígitos e formata (xx) xxxxx-xxxx ou (xx) xxxx-xxxx
      const digits = value.replace(/\D/g, '');
      let formatted = digits;
      if (digits.length > 10) {
        formatted = digits.replace(/(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
      } else if (digits.length > 6) {
        formatted = digits.replace(/(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
      } else if (digits.length > 2) {
        formatted = digits.replace(/(\d{2})(\d{0,5})/, '($1) $2');
      }
      setFormData({ ...formData, [name]: formatted });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const parseMedidas = (medidas) => {
    // espera formato LxA ou "L x A" (ex: 120x150)
    const m = medidas.replace(/\s/g, "").split(/[xX]/);
    const largura = parseFloat(m[0]) || 0;
    const altura = parseFloat(m[1]) || 0;
    return { largura, altura };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // validações básicas
    const errors = {};
    if (!formData.modelo || formData.modelo.trim().length < 2) errors.modelo = "Informe o modelo (min 2 caracteres)";
    const { largura, altura } = parseMedidas(formData.medidas);
    if (largura <= 0 || altura <= 0) errors.medidas = "Medidas inválidas. Use formato LxA com números maiores que 0";
    if (!formData.nome || formData.nome.trim().length < 2) errors.nome = "Informe seu nome (min 2 caracteres)";
    const tel = formData.telefone.replace(/\D/g, '');
    if (!tel || tel.length < 8) errors.telefone = "Telefone inválido (mínimo 8 dígitos)";

    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const payload = {
      modelo: formData.modelo,
      largura,
      altura,
      cor: formData.cor || "",
      cliente: formData.nome,
      telefone: formData.telefone,
    };

    try {
      setSending(true);
      const res = await api.post("/pedidos", payload);
      if (res.status === 201) {
        alert("Pedido enviado com sucesso!");
        setFormData({ modelo: "", medidas: "", nome: "", telefone: "", cor: "" });
        setFormErrors({});
      } else {
        alert("Erro ao enviar pedido");
      }
    } catch (err) {
      console.error(err);
      alert("Erro ao conectar com o servidor!");
    }
    finally {
      setSending(false);
    }
  };

  return (
    <div className="sobmedida-page">
      <h1>Persiana Sob Medida</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="modelo"
          placeholder="Modelo da persiana"
          value={formData.modelo}
          onChange={handleChange}
          required
        />
        {formErrors.modelo && <div className="form-error">{formErrors.modelo}</div>}
        <input
          type="text"
          name="medidas"
          placeholder="Medidas (LxA) - ex: 120x150"
          value={formData.medidas}
          onChange={handleChange}
          required
        />
        {formErrors.medidas && <div className="form-error">{formErrors.medidas}</div>}
        <input
          type="text"
          name="cor"
          placeholder="Cor"
          value={formData.cor}
          onChange={handleChange}
        />
        <input
          type="text"
          name="nome"
          placeholder="Seu nome"
          value={formData.nome}
          onChange={handleChange}
          required
        />
        {formErrors.nome && <div className="form-error">{formErrors.nome}</div>}
        <input
          type="text"
          name="telefone"
          placeholder="Telefone"
          value={formData.telefone}
          onChange={handleChange}
          required
        />
        {formErrors.telefone && <div className="form-error">{formErrors.telefone}</div>}
        <button type="submit" disabled={sending}>{sending ? 'Enviando...' : 'Enviar Pedido'}</button>
      </form>

      <Footer />
    </div>
  );
}

export default SobMedida;
