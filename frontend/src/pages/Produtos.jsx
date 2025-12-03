import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import Footer from "../components/Footer";
import "../index.css";

function resolveImage(imagem) {
  if (!imagem) return "/logo192.png";
  if (imagem.startsWith("http://") || imagem.startsWith("https://")) return imagem;
  
  // primeiro tenta backend uploads (para imagens enviadas via admin)
  const name = imagem.split('/').pop();
  return `http://localhost:4000/uploads/${name}`;
}

export default function Produtos() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [diag, setDiag] = useState([]);

  useEffect(() => {
    async function fetchProdutos() {
      setLoading(true);
      const results = [];

      // 1) axios via api (proxy /api)
      try {
        const r = await api.get('/persianas');
        results.push({ method: 'axios /api (proxy)', ok: true, status: r.status, length: Array.isArray(r.data) ? r.data.length : undefined });
        setProdutos(r.data || []);
        setDiag(results);
        setLoading(false);
        return;
      } catch (err) {
        results.push({ method: 'axios /api (proxy)', ok: false, error: err.message || String(err) });
      }

      // 2) fetch relative /api
      try {
        const r2 = await fetch('/api/persianas');
        const text = await r2.text();
        if (r2.ok) {
          const data = JSON.parse(text);
          results.push({ method: 'fetch /api (relative)', ok: true, status: r2.status, length: Array.isArray(data) ? data.length : undefined });
          setProdutos(data || []);
          setDiag(results);
          setLoading(false);
          return;
        } else {
          results.push({ method: 'fetch /api (relative)', ok: false, status: r2.status, body: text });
        }
      } catch (err) {
        results.push({ method: 'fetch /api (relative)', ok: false, error: err.message || String(err) });
      }

      // 3) fetch absolute to backend
      try {
        const r3 = await fetch('http://localhost:4000/api/persianas');
        const text3 = await r3.text();
        if (r3.ok) {
          const data = JSON.parse(text3);
          results.push({ method: 'fetch http://localhost:4000/api', ok: true, status: r3.status, length: Array.isArray(data) ? data.length : undefined });
          setProdutos(data || []);
          setDiag(results);
          setLoading(false);
          return;
        } else {
          results.push({ method: 'fetch http://localhost:4000/api', ok: false, status: r3.status, body: text3 });
        }
      } catch (err) {
        results.push({ method: 'fetch http://localhost:4000/api', ok: false, error: err.message || String(err) });
      }

      setDiag(results);
      setLoading(false);
      setError('Não foi possível carregar os produtos. Veja diagnóstico abaixo.');
    }
    fetchProdutos();
  }, []);

  return (
    <div className="produtos-page">
      <div className="container" style={{ paddingTop: 20 }}>
        <h1 className="section-title">Produtos</h1>
        <div className="grid" style={{ marginTop: 10 }}>
          {loading && (
            <div style={{ gridColumn: '1/-1', textAlign: 'center' }}>
              <div className="spinner" aria-hidden="true"></div>
            </div>
          )}

          {error && (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', color: '#ffb4b4' }}>{error}</div>
          )}

          {!loading && !error && produtos.length === 0 && (
            <div style={{ gridColumn: '1/-1', textAlign: 'center' }}>Nenhum produto encontrado.</div>
          )}

          {!loading && !error && produtos.map((p) => (
            <Link to={`/produtos/${p._id}`} key={p._id} style={{ textDecoration: 'none' }}>
              <div className="card">
                <img 
                  loading="lazy" 
                  src={resolveImage(p.imagem)} 
                  alt={p.nome} 
                  onLoad={(e)=>{
                    e.currentTarget.classList.add('loaded');
                    console.log('Imagem carregada:', p.imagem, '→', resolveImage(p.imagem));
                  }}
                  onError={(e) => {
                    console.error('Erro ao carregar imagem:', resolveImage(p.imagem));
                    e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="150"%3E%3Crect width="200" height="150" fill="%23ddd"/%3E%3Ctext x="10" y="75" fill="%23999" font-size="12"%3ESem imagem%3C/text%3E%3C/svg%3E';
                  }}
                />
                <div className="card-content">
                  <h4>{p.nome}</h4>
                  <p>{p.descricao}</p>
                  <p style={{ color: 'var(--accent)', fontWeight: 600 }}>R$ {p.preco}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}

