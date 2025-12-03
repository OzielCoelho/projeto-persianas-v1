import React from "react";
import "../index.css";

function Footer() {
  return (
    <footer className="footer" id="contato">
  <p>© {new Date().getFullYear()} Techlini</p>
  <p>WhatsApp: (92) 99235-8585 | techlini@gmail.com</p>
    </footer>
  );
}

export default Footer;
