import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import '../styles/AdminPersianas.css';

export default function AdminPersianas() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nome: '',
    descricao: '',
    preco: '',
    categoria: '',
    imagem: ''
  });
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const apiBase = (process.env.REACT_APP_API_URL || 'http://localhost:4000/api');
  const backendBase = apiBase.replace(/\/api\/?$/, '');
  const [persianas, setPersianas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    carregarPersianas();
  }, [navigate, carregarPersianas]);

  const carregarPersianas = useCallback(async () => {
    try {
      const response = await api.get('/persianas');
      console.log('Persianas carregadas:', response.data);
      console.log('Backend base URL:', backendBase);
      setPersianas(response.data);
    } catch (err) {
      setError('Erro ao carregar persianas');
    }
  }, [backendBase]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) {
      setFile(null);
      setPreviewUrl(null);
      return;
    }

    // client-side validation: image type and max size 5MB
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (!f.type.startsWith('image/')) {
      setError('Arquivo inválido: envie apenas imagens.');
      setFile(null);
      setPreviewUrl(null);
      return;
    }
    if (f.size > maxSize) {
      setError('Arquivo muito grande: máximo 5MB.');
      setFile(null);
      setPreviewUrl(null);
      return;
    }

    setError('');
    setFile(f);
    const url = URL.createObjectURL(f);
    setPreviewUrl(url);
  };

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (file) {
        const fd = new FormData();
        fd.append('nome', formData.nome);
        fd.append('descricao', formData.descricao);
        fd.append('preco', formData.preco);
        fd.append('categoria', formData.categoria);
        fd.append('imagem', file);
        await api.post('/persianas', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      } else {
        await api.post('/persianas', formData);
      }
      setSuccess('Persiana cadastrada com sucesso!');
      setFormData({
        nome: '',
        descricao: '',
        preco: '',
        categoria: '',
        imagem: ''
      });
      setFile(null);
      setPreviewUrl(null);
      carregarPersianas();
    } catch (err) {
      setError(err.response?.data?.error || 'Erro ao cadastrar persiana');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja deletar?')) return;

    try {
      await api.delete(`/persianas/${id}`);
      setSuccess('Persiana deletada com sucesso!');
      carregarPersianas();
    } catch (err) {
      setError('Erro ao deletar persiana');
    }
  };

  return (
    <div className="admin-container">
      <h1>Gerenciar Persianas</h1>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="admin-content">
        <div className="form-section">
          <h2>Cadastrar Nova Persiana</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Nome *</label>
              <input
                type="text"
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                required
                placeholder="Ex: Persiana Roller"
              />
            </div>

            <div className="form-group">
              <label>Descrição *</label>
              <textarea
                name="descricao"
                value={formData.descricao}
                onChange={handleChange}
                required
                placeholder="Descreva a persiana"
                rows="3"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Preço (R$) *</label>
                <input
                  type="number"
                  name="preco"
                  value={formData.preco}
                  onChange={handleChange}
                  required
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                />
              </div>

              <div className="form-group">
                <label>Categoria *</label>
                <select
                  name="categoria"
                  value={formData.categoria}
                  onChange={handleChange}
                  required
                >
                  <option value="">Selecione uma categoria</option>
                  <option value="roller">Roller</option>
                  <option value="romana">Romana</option>
                  <option value="vertical">Vertical</option>
                  <option value="blackout">Blackout</option>
                  <option value="articulada">Articulada</option>
                  <option value="sob-medida">Sob Medida</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Imagem (nome do arquivo)</label>
              <input
                type="file"
                name="imagem"
                accept="image/*"
                onChange={handleFileChange}
              />
              <small>Escolha um arquivo para enviar (opcional). Se não enviar, pode informar o nome do arquivo manualmente.</small>
              {previewUrl && (
                <div style={{ marginTop: 15 }}>
                  <p><strong>Preview:</strong></p>
                  <img src={previewUrl} alt="preview" style={{maxWidth: '100%', maxHeight: 200, borderRadius: 6}} />
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
            >
              {loading ? 'Cadastrando...' : 'Cadastrar Persiana'}
            </button>
          </form>
        </div>

        <div className="list-section">
          <h2>Persianas Cadastradas</h2>
          {persianas.length === 0 ? (
            <p className="empty-message">Nenhuma persiana cadastrada</p>
          ) : (
            <div className="persianas-list">
              {persianas.map(persiana => (
                <div key={persiana._id} className="persiana-card">
                  {persiana.imagem && (
                    <div style={{ marginBottom: 10 }}>
                      <img 
                        src={`${backendBase}/uploads/${persiana.imagem}`} 
                        alt={persiana.nome} 
                        className="persiana-thumb" 
                        style={{maxWidth: '100%', height: 120, objectFit: 'cover', borderRadius: 6}}
                        onError={(e) => {
                          console.error('Erro ao carregar imagem:', e.target.src);
                          e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="120"%3E%3Crect width="200" height="120" fill="%23ddd"/%3E%3Ctext x="50" y="60" fill="%23999" font-size="14"%3EImagem não encontrada%3C/text%3E%3C/svg%3E';
                        }}
                      />
                    </div>
                  )}
                  <div className="card-header">
                    <h3>{persiana.nome}</h3>
                    <span className="categoria-badge">{persiana.categoria}</span>
                  </div>
                  <p className="descricao">{persiana.descricao}</p>
                  <div className="card-footer">
                    <span className="preco">R$ {persiana.preco?.toFixed(2)}</span>
                    <button
                      onClick={() => handleDelete(persiana._id)}
                      className="btn btn-danger"
                    >
                      Deletar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
