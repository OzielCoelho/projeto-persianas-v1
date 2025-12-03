# Backend - PROJETO-PERSIANAS

Instruções rápidas para rodar o backend localmente.

Pré-requisitos:
- Node.js (LTS recomendado)
- MongoDB (ex.: rodando localmente em mongodb://localhost:27017)

Passos:

1. Instalar dependências

```powershell
cd C:\Users\junio\Documents\projeto-persianas\backend
npm install
```

2. Criar arquivo `.env` com base em `.env.example` (substituir valores reais)

3. Rodar em modo de desenvolvimento

```powershell
$env:MONGO_URI='mongodb://localhost:27017/persianas'; npm run dev
```

Observações:
- `JWT_SECRET` no `.env` deve ser um valor seguro em produção.
- Se o MongoDB estiver em outro host, atualize `MONGO_URI`.
- `FRONTEND_URL` pode ser definido para restringir CORS em produção.
