import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  useEffect(() => {
    // quando o menu abre no mobile, adicionamos uma classe no body para ajustar o layout
    if (menuOpen) {
      document.body.classList.add('nav-open');
    } else {
      document.body.classList.remove('nav-open');
    }
    return () => document.body.classList.remove('nav-open');
  }, [menuOpen]);

  useEffect(() => {
    try{
      const u = localStorage.getItem('user');
      if (u) setUser(JSON.parse(u));
    }catch(e){ setUser(null); }
  }, []);

  function handleLogout(){
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  }

  return (
    <header className="navbar">
      <div className="navbar-container">
        <h1 className="logo">Techlini</h1>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Início</Link>
          <Link to="/produtos" onClick={() => setMenuOpen(false)}>Persianas</Link>
          <Link to="/sobmedida" onClick={() => setMenuOpen(false)}>Sob Medida</Link>
          <Link to="/contato" onClick={() => setMenuOpen(false)}>Contato</Link>
          {!user ? (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)}>Entrar</Link>
            </>
          ) : (
            <>
              <span style={{ color: '#fff', marginLeft: 12 }}>{user.name}</span>
              <Link to="/admin/persianas" onClick={() => setMenuOpen(false)} style={{ color: '#ffc107', fontWeight: 'bold' }}>⚙️ Admin</Link>
              <button onClick={handleLogout} style={{ marginLeft: 12 }}>Sair</button>
            </>
          )}
        </nav>

        <div
          className={`menu-toggle ${menuOpen ? "open" : ""}`}
          onClick={toggleMenu}
          role="button"
          tabIndex={0}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') toggleMenu(); }}
        >
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>
    </header>
  );
}
