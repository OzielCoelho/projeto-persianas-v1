import React from "react";
import Footer from "../components/Footer";
import "../index.css";

export default function Contato() {
  return (
    <div className="contato-page" id="contato">

      <section className="about-card" aria-labelledby="quem-somos">
        <h2 id="quem-somos">QUEM SOMOS?</h2>
        <p>
          A Techlini é uma empresa com mais de uma década de experiência especializada em cortinas, toldos, coberturas especiais e móveis sob medida, com operações em Manaus e Boa Vista, atendendo com excelência no mercado brasileiro. A empresa se destaca pela experiência, representação comercial estratégica em Roraima e no Amazonas, produtos exclusivos de alta qualidade com uma média de 5 anos de garantia, e um compromisso inabalável com padrões de segurança e desempenho rigorosos.
        </p>
        <p>
          A missão da Techlini é aprimorar a vida de seus clientes, oferecendo soluções de qualidade para tornar seus espaços mais atraentes e funcionais. A empresa convida os clientes a fazerem parte de sua jornada de inovação e a experimentar um atendimento ao cliente excepcional.
        </p>
  </section>

  <h1>Contato</h1>

  <div className="contact-card">
    <p>Rua Av. Alvaro Maia, 768 – Centro, Manaus – AM, 69020-210</p>
    <p>Telefone: (92) 99235-8585</p>
    <p>Email: techlini@gmail.com</p>
    <p>WhatsApp: (92) 99235-8585 | techlini@gmail.com</p>
      </div>
      <Footer />
    </div>
  );
}
