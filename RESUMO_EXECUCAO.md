# 🏢 Condomínio IA - Resumo da Execução

## ✅ Configuração Concluída

1. **Dependências**: Instaladas com sucesso
2. **Banco de Dados**: PostgreSQL rodando no Docker (porta 5432)
3. **Migrações**: Executadas com sucesso
4. **Ambiente**: Arquivo `.env` criado

## ⚠️ Problema Identificado

O **tsx** (TypeScript executor) está apresentando incompatibilidade com o **Node.js v23.11.0**.

## 🔧 Soluções

### Solução 1: Usar Node.js LTS (Recomendado)

1. Instale o Node.js LTS (v20.x): https://nodejs.org/
2. Reinicie o terminal
3. Execute:
   ```bash
   npm run server:dev
   ```

### Solução 2: Executar Manualmente com npx

```bash
# Terminal 1 - Backend
npx --yes tsx@latest server/index.ts

# Terminal 2 - Frontend
npm run expo:dev
```

### Solução 3: Usar ts-node-dev

```bash
npm install -g ts-node-dev
ts-node-dev server/index.ts
```

## 📝 Credenciais de Teste

Após executar `/api/seed`, você pode usar:

**Admin:**
- Email: admin@demo.com
- Senha: admin123

**Morador:**
- Email: morador@demo.com
- Senha: morador123

## 🌐 URLs

- Backend: http://localhost:5000
- Frontend (Expo): http://localhost:8081
- API Docs: http://localhost:5000/api

## 🐳 Comandos Docker

```bash
# Ver status
docker ps

# Parar banco
docker stop condominio-ia-db

# Iniciar banco
docker start condominio-ia-db

# Ver logs
docker logs condominio-ia-db
```

## 📂 Estrutura

```
condominio-ia-1/
├── server/          # Backend (Node.js + Express + PostgreSQL)
├── client/          # Frontend (Expo React Native)
├── shared/          # Schemas compartilhados
├── .env             # Variáveis de ambiente
├── iniciar.bat      # Script de inicialização
└── start-server.bat # Script do servidor
```

## 🚀 Execução Rápida

```bash
# 1. Certifique-se que o Docker está rodando
docker ps

# 2. Inicie o banco (se necessário)
docker start condominio-ia-db

# 3. Em um terminal, inicie o backend
npm run server:dev

# 4. Em outro terminal, inicie o frontend
npm run expo:dev

# 5. Pressione 'w' para abrir no navegador
```

---

**Nota**: O problema com tsx é temporário e será resolvido com uma atualização do pacote ou usando uma versão LTS do Node.js.
