# 🏢 Condomínio IA - Projeto Executando com Sucesso! 🎉

## ✅ Status: FUNCIONANDO

O servidor backend está rodando na porta **3000** com sucesso!

## 🚀 Como Executar

### Opção 1: Usar o script start.js (Recomendado)

```bash
node start.js
```

### Opção 2: Compilar e executar

```bash
npm run server:build
node start.js
```

## 🌐 URLs Disponíveis

- **Backend API**: http://localhost:3000
- **Seed (dados demo)**: http://localhost:3000/api/seed
- **Login**: http://localhost:3000/api/auth/login

## 👤 Credenciais de Teste

### Admin
- **Email**: admin@demo.com
- **Senha**: admin123

### Morador
- **Email**: morador@demo.com
- **Senha**: morador123

## 📱 Próximos Passos - Frontend Expo

Para iniciar o frontend React Native:

```bash
# Em outro terminal
npm run expo:dev
```

Depois pressione:
- **'w'** para abrir no navegador web
- **'a'** para Android (se tiver emulador)
- **'i'** para iOS (apenas macOS)

## 🔧 Configuração Atual

- ✅ Node.js v24.13.0 (LTS)
- ✅ PostgreSQL rodando no Docker (porta 5432)
- ✅ Banco de dados: `condominio_ia`
- ✅ Backend rodando na porta 3000
- ✅ Dados de demonstração criados
- ✅ bcryptjs (substituiu bcrypt para compatibilidade)

## 📝 Arquivos Importantes

- **`.env`** - Configurações de ambiente
- **`start.js`** - Script para iniciar o servidor
- **`server_dist/index.js`** - Servidor compilado
- **`COMO_EXECUTAR.md`** - Guia detalhado

## 🐳 Docker (Banco de Dados)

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

## 🎯 Endpoints da API

### Autenticação
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Registro

### Chats (Requer autenticação)
- `GET /api/chats` - Listar chats
- `POST /api/chats` - Criar chat
- `GET /api/chats/:id` - Ver chat
- `DELETE /api/chats/:id` - Deletar chat
- `POST /api/chats/:id/messages` - Enviar mensagem (com IA)

### Admin (Requer autenticação de admin)
- `GET /api/admin/stats` - Estatísticas
- `GET /api/admin/users` - Listar usuários
- `POST /api/admin/users` - Criar usuário
- `GET /api/admin/documents` - Listar documentos
- `POST /api/admin/documents` - Criar documento
- `DELETE /api/admin/documents/:id` - Deletar documento

### Utilitários
- `POST /api/seed` - Criar dados de demonstração

## ⚠️ Observações

1. **OpenAI API**: Atualmente usando uma chave placeholder. Para funcionalidades de IA, você precisa:
   - Obter uma chave real em https://platform.openai.com/api-keys
   - Atualizar `AI_INTEGRATIONS_OPENAI_API_KEY` no arquivo `.env`

2. **Porta**: O servidor está na porta 3000 (mudou de 5000 para evitar conflitos)

3. **Host**: Servidor configurado para `localhost` (compatibilidade Windows)

## 🎉 Sucesso!

O projeto está completamente configurado e funcionando!

---

**Desenvolvido com IA para gestão de condomínios** 🏢✨
