# Setup MongoDB Atlas (Cloud Database)

Guia passo a passo para colocar seu banco de dados na web usando MongoDB Atlas (gratuito).

## Passos

### 1. Criar Conta no MongoDB Atlas
- Acesse: https://www.mongodb.com/cloud/atlas
- Clique em "Sign Up" ou "Create Free Account"
- Preencha email, senha e confirme
- Verifique seu email e complete o registro

### 2. Criar um Projeto
- Após login, clique em "Create" (ou "New Project")
- Nomeie o projeto: "projeto-persianas"
- Clique em "Next" e depois "Create Project"

### 3. Criar um Cluster (Banco de Dados)
- Na página do projeto, clique em "Create Deployment"
- Escolha o plano **M0 Sandbox** (gratuito)
- Selecione a região mais próxima (ex.: São Paulo - `sa-east-1`)
- Clique em "Create Deployment"
- Aguarde 3-5 minutos até o cluster estar pronto (verá status "Active")

### 4. Criar Usuário do Banco
- Na página do cluster, vá para "Security" → "Database Access"
- Clique em "Add New Database User"
- Preencha:
  - **Username**: `admin` (ou outro nome)
  - **Password**: Crie uma senha forte (ex.: `PersiAnas2024!@#`)
  - **Built-in Role**: `Built-in role: Atlas admin`
- Clique em "Add User"

### 5. Permitir Acesso pela Internet
- Vá para "Security" → "Network Access"
- Clique em "Add IP Address"
- Escolha uma das opções:
  - **"Allow Access from Anywhere"**: Permite qualquer IP (0.0.0.0/0) — mais simples para dev
  - **"Add Current IP Address"**: Permite apenas seu IP (mais seguro)
- Clique em "Confirm"

### 6. Obter Connection String
- Volte para a página do cluster
- Clique em "Connect"
- Escolha "Drivers" (Node.js)
- Copie a string de conexão (ex.):
  ```
  mongodb+srv://admin:SUA_SENHA@cluster0.xxxxx.mongodb.net/persianas?retryWrites=true&w=majority
  ```
- **Substitua `SUA_SENHA` pela senha que você criou no passo 4**

### 7. Atualizar o `.env` do Backend
- Abra o arquivo: `backend/.env`
- Substitua a linha `MONGO_URI`:
  ```bash
  # De:
  MONGO_URI=mongodb://127.0.0.1:27017/persianas
  
  # Para:
  MONGO_URI=mongodb+srv://admin:SUA_SENHA@cluster0.xxxxx.mongodb.net/persianas?retryWrites=true&w=majority
  ```
- **Cole exatamente a string do passo 6 (não esqueça de substituir a senha)**
- Salve o arquivo

### 8. Testar Conexão
- No PowerShell, reinicie o backend:
  ```powershell
  cd C:\Users\junio\Documents\projeto-persianas\backend
  npm run dev
  ```
- Procure no log por: `✅ Conectado ao MongoDB`
- Se aparecer erro, revise a senha e a string de conexão

### 9. Testar Endpoint de Health
- Em outro PowerShell:
  ```powershell
  Invoke-RestMethod -Uri 'http://localhost:4000/health'
  ```
- Resposta esperada:
  ```
  ok mongoState
  -- ----------
  True          1
  ```

## Próximos Passos

- Seu banco agora está na web — qualquer computador pode conectar usando a connection string.
- Você pode visualizar/gerenciar dados no MongoDB Atlas via dashboard → "Collections".
- Para produção, altere `JWT_SECRET` e use uma senha forte no `.env`.

## Troubleshooting

| Erro | Solução |
|------|---------|
| "Connection refused" | Verifique se o cluster está "Active" no Atlas e aguarde 5 min |
| "Authentication failed" | Confirme a senha no `.env` — deve ser exatamente a criada |
| "IP not allowed" | Vá para Network Access no Atlas e adicione seu IP |
| "ENOTFOUND" | Verifique conexão de internet e se a string está correta |

