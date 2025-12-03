import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

export default function Register(){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [phone, setPhone] = useState('');
  const [cpfCnpj, setCpfCnpj] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function handleSubmit(e){
    e.preventDefault();
    setError(null);
    try{
      if (password !== confirmPassword) {
        setError('As senhas não coincidem');
        return;
      }
      // limpar erro antes do request
      setError(null);
      await api.post('/auth/register', { name, email, password, phone, cpfCnpj, birthDate });
      // opcional: logar automaticamente
      const login = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', login.data.token);
      localStorage.setItem('user', JSON.stringify(login.data.user));
      navigate('/');
    }catch(err){
      setError(err.response?.data?.error || 'Erro ao registrar');
    }
  }

  return (
    <div className="sobmedida-page">
      <h1>Cadastro</h1>
      <form onSubmit={handleSubmit} style={{ maxWidth: 640 }}>
        <input type="text" placeholder="Nome completo" value={name} onChange={e=>setName(e.target.value)} required />
        <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <div style={{ position: 'relative' }}>
          <input type={showPassword ? 'text' : 'password'} placeholder="Senha" value={password} onChange={e=>{ setPassword(e.target.value); setError(null); }} required />
          <button type="button" onClick={()=>setShowPassword(s => !s)} style={{ position: 'absolute', right: 8, top: 8, background: 'transparent', border: 'none', color: '#9acfa8', cursor: 'pointer' }} aria-label="Mostrar senha">{showPassword ? 'Ocultar' : 'Mostrar'}</button>
        </div>
        <div style={{ position: 'relative' }}>
          <input type={showConfirmPassword ? 'text' : 'password'} placeholder="Confirmar senha" value={confirmPassword} onChange={e=>{ setConfirmPassword(e.target.value); setError(null); }} required />
          <button type="button" onClick={()=>setShowConfirmPassword(s => !s)} style={{ position: 'absolute', right: 8, top: 8, background: 'transparent', border: 'none', color: '#9acfa8', cursor: 'pointer' }} aria-label="Mostrar confirmar senha">{showConfirmPassword ? 'Ocultar' : 'Mostrar'}</button>
        </div>

        {confirmPassword && (
          password === confirmPassword
            ? <div className="form-success">Senhas coincidem</div>
            : <div className="form-error">Senhas não coincidem</div>
        )}

        <input type="tel" placeholder="Telefone" value={phone} onChange={e=>setPhone(e.target.value)} />
        <input type="text" placeholder="CPF ou CNPJ" value={cpfCnpj} onChange={e=>setCpfCnpj(e.target.value)} />

  <label>Data de nascimento</label>
  <input type="date" value={birthDate} onChange={e=>setBirthDate(e.target.value)} required />

        {error && <div className="form-error">{error}</div>}
        <button type="submit">Criar conta</button>
      </form>
      <p>Já tem conta? <Link to="/login">Entrar</Link></p>
    </div>
  );
}
