const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const pedidosRoutes = require("./routes/pedidos");
const persianasRoutes = require("./routes/persianas");
const authRoutes = require("./routes/auth");
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;

// CORS
if (process.env.NODE_ENV === 'production') {
  const allowedOrigins = [];
  if (process.env.FRONTEND_URL) allowedOrigins.push(process.env.FRONTEND_URL);
  const corsOptions = {
    origin: function(origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.indexOf(origin) !== -1) return callback(null, true);
      return callback(new Error('Not allowed by CORS'));
    }
  };
  app.use(cors(corsOptions));
} else {
  app.use(cors());
}

app.use(express.json());

// Servir arquivos enviados (uploads)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Healthcheck
app.get('/health', (req, res) => {
  const state = mongoose.connection.readyState; // 0 disconnected, 1 connected
  res.json({ ok: true, mongoState: state });
});

app.get('/', (req, res) => res.send('API funcionando 🚀'));

app.use('/api/persianas', persianasRoutes);
app.use('/api/pedidos', pedidosRoutes);
app.use('/api/auth', authRoutes);

// Start server after ensuring MongoDB connection (with retry)
async function startServer() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/persianas';

  const maxRetries = 5;
  let attempt = 0;
  while (attempt < maxRetries) {
    try {
      await mongoose.connect(mongoUri, { dbName: undefined });
      console.log('✅ Conectado ao MongoDB');
      break;
    } catch (err) {
      attempt += 1;
      console.error(`❌ Erro ao conectar ao MongoDB (tentativa ${attempt}/${maxRetries}):`, err && err.message ? err.message : err);
      if (attempt >= maxRetries) {
        console.error('🚨 Não foi possível conectar ao MongoDB após várias tentativas. Saindo.');
        process.exit(1);
      }
      // aguarda 2s antes de tentar novamente
      await new Promise(r => setTimeout(r, 2000));
    }
  }

  app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
}

startServer().catch(err => {
  console.error('Erro ao iniciar o servidor:', err);
  process.exit(1);
});
