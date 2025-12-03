# Projeto Persianas

Este repositório contém um backend (Express + MongoDB) e um frontend (React) para um site de venda de persianas.

## Requisitos
- Node.js (v16+ recomendado)
- MongoDB rodando localmente (ou string `MONGO_URI` configurada)

## Como rodar localmente

1. Backend

```powershell
cd backend
npm install
npm run dev
```

- O backend ficará disponível em `http://localhost:4000`.
- Endpoints principais:
  - GET /api/persianas
  - POST /api/persianas (criar persiana)
  - GET /api/pedidos
  - POST /api/pedidos (criar pedido)

2. Frontend

```powershell
cd frontend
npm install
npm start
```

- O frontend roda em `http://localhost:3000` por padrão e faz chamadas para `http://localhost:4000/api`.

## Testes rápidos automatizados

Existe um script simples de testes no backend:

```powershell
node backend/scripts/test_api.js
```

Este script faz:
- GET /api/persianas
- POST /api/pedidos (payload de exemplo)
