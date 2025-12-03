import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import Footer from '../components/Footer';
import '../index.css';

export default function ProdutoDetalhe(){
  const { id } = useParams();
  const [produto, setProduto] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    async function fetchProduto(){
      try{
        setLoading(true);
        const res = await api.get(`/persianas/${id}`);
        setProduto(res.data);
      }catch(err){
        console.error(err);
        setError('Não foi possível carregar o produto.');
      }
      setLoading(false);
    }
    fetchProduto();
  }, [id]);

  if (error) return <div className="container"><p>{error}</p></div>;
  if (loading) return <div className="container"><div className="spinner"></div></div>;
  if (!produto) return <div className="container"><p>Produto não encontrado.</p></div>;

  return (
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'start' }}>
        <div>
          <img src={produto.imagem ? produto.imagem.replace('https://raw.githubusercontent.com/wesleybatiista/persianas/main/public/', '/images/') : '/logo192.png'} alt={produto.nome} style={{ width: '100%', borderRadius: 12 }} />
        </div>
        <div>
          <h1>{produto.nome}</h1>
          <p style={{ color: 'var(--muted)' }}>{produto.descricao}</p>
          <p style={{ color: 'var(--accent)', fontWeight: 700, fontSize: 20 }}>R$ {produto.preco}</p>
          <div style={{ marginTop: 20 }}>
            <h3>Solicitar Sob Medida</h3>
            <p>Use a página <a href="/sobmedida">Sob Medida</a> para enviar um pedido personalizado deste modelo.</p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
