import React from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import "../index.css";
import "./Home.css";

function Home() {
  return (
    <div className="app">
      {/* header removed — global Navbar handles the top navigation */}

      <header
        id="home"
        className="home-hero"
        role="banner"
        aria-label="Hero do site"
        style={{ backgroundImage: `url(${process.env.PUBLIC_URL + '/images/img1.webp'})` }}
      >
        <div className="overlay">
          <div className="hero-content">
            <h2>Persianas sob medida</h2>
            <p>Conforto, beleza e funcionalidade para o seu ambiente</p>
            <div style={{display: 'flex', gap: '12px', alignItems: 'center', justifyContent: 'center'}}>
              <Link to="/produtos" className="btn primary" aria-label="Ver produtos">Ver mais persianas</Link>
              <Link to="/sobmedida" className="btn primary" aria-label="Solicitar sob medida">Solicitar Sob Medida</Link>
            </div>
          </div>
        </div>
      </header>

      <section id="persianas">
        <h3 className="section-title">Nossas Persianas</h3>
        <div className="grid">
          <div className="card">
            <img src={process.env.PUBLIC_URL + '/images/blackout.webp'} alt="Persiana Blackout" />
            <div className="card-content">
              <h4>Persiana Blackout</h4>
              <p>Praticidade e design moderno.</p>
            </div>
          </div>
          <div className="card">
            <img src={process.env.PUBLIC_URL + '/images/romana.webp'} alt="Persiana Romana" />
            <div className="card-content">
              <h4>Persiana Romana</h4>
              <p>Texturas sofisticadas para ambientes clássicos.</p>
            </div>
          </div>
          <div className="card">
            <img src={process.env.PUBLIC_URL + '/images/pers.webp'} alt="Persiana Tela" />
            <div className="card-content">
              <h4>Persiana Tela</h4>
              <p>Proteção solar com design discreto.</p>
            </div>
          </div>
          <div className="card">
            <img src={process.env.PUBLIC_URL + '/images/toldvertical.webp'} alt="Toldo Vertical" />
            <div className="card-content">
              <h4>Toldo Vertical</h4>
              <p>Versatilidade e proteção contra sol lateral.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
