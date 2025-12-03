import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SobMedida from "./pages/SobMedida";
import Produtos from "./pages/Produtos";
import Contato from "./pages/Contato";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/Navbar";
import ProdutoDetalhe from "./pages/ProdutoDetalhe";
import AdminPersianas from "./pages/AdminPersianas";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/produtos" element={<Produtos />} />
          <Route path="/produtos/:id" element={<ProdutoDetalhe />} />
          <Route path="/sobmedida" element={<SobMedida />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin/persianas" element={<AdminPersianas />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
