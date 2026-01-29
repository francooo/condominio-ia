# 🏢 Condomínio IA - Guia de Execução

## 📋 Pré-requisitos

- Node.js (instalado ✅)
- Docker Desktop (instalado ✅ - **precisa estar rodando**)
- npm (instalado ✅)

## 🚀 Passo a Passo para Executar o Projeto

### 1. Iniciar o Docker Desktop

⚠️ **IMPORTANTE**: Antes de continuar, você precisa:
1. Abrir o **Docker Desktop** no Windows
2. Aguardar até que o ícone fique verde (Docker rodando)
3. Verificar se está rodando com: `docker ps`

### 2. Criar o Banco de Dados PostgreSQL

Execute o comando abaixo para criar um container PostgreSQL:

```bash
docker run -d --name condominio-ia-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=condominio_ia -p 5432:5432 postgres:15-alpine
```

**Verificar se o container está rodando:**
```bash
docker ps
```

Você deve ver o container `condominio-ia-db` na lista.

### 3. Executar as Migrações do Banco de Dados

```bash
npm run db:push
```

Este comando irá criar todas as tabelas necessárias no banco de dados.

### 4. Iniciar o Servidor Backend

Em um terminal, execute:

```bash
npm run server:dev
```

O servidor backend estará rodando em: **http://localhost:5000**

### 5. Iniciar o Expo (Frontend)

Em **outro terminal**, execute:

```bash
npm run expo:dev
```

O Expo estará rodando em: **http://localhost:8081**

### 6. Acessar o Aplicativo

Após iniciar o Expo, você verá um QR code no terminal. Você pode:

- **Pressionar 'w'** para abrir no navegador web
- **Escanear o QR code** com o app Expo Go no seu celular
- **Pressionar 'a'** para abrir no emulador Android (se instalado)
- **Pressionar 'i'** para abrir no simulador iOS (apenas macOS)

## 🛠️ Comandos Úteis

### Parar o Banco de Dados
```bash
docker stop condominio-ia-db
```

### Iniciar o Banco de Dados (se já foi criado)
```bash
docker start condominio-ia-db
```

### Remover o Banco de Dados
```bash
docker rm -f condominio-ia-db
```

### Ver logs do container
```bash
docker logs condominio-ia-db
```

### Acessar o PostgreSQL diretamente
```bash
docker exec -it condominio-ia-db psql -U postgres -d condominio_ia
```

## 📁 Estrutura do Projeto

```
condominio-ia-1/
├── client/          # Frontend Expo React Native
├── server/          # Backend Node.js/Express
├── shared/          # Código compartilhado (schemas, types)
├── .env             # Variáveis de ambiente (criado ✅)
└── package.json     # Dependências e scripts
```

## 🔧 Variáveis de Ambiente

O arquivo `.env` foi criado com as seguintes configurações:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/condominio_ia
PORT=5000
NODE_ENV=development
```

## ⚠️ Troubleshooting

### Erro: "DATABASE_URL must be set"
- Verifique se o arquivo `.env` existe na raiz do projeto
- Verifique se o Docker está rodando

### Erro: "EADDRINUSE" (porta em uso)
- Verifique se já existe outro processo usando a porta 5000 ou 8081
- Use `netstat -ano | findstr :5000` para encontrar o processo

### Erro ao conectar ao banco de dados
- Verifique se o container PostgreSQL está rodando: `docker ps`
- Verifique os logs: `docker logs condominio-ia-db`

## 🎯 Próximos Passos

Após seguir este guia, você terá:
- ✅ Banco de dados PostgreSQL rodando no Docker
- ✅ Backend API rodando na porta 5000
- ✅ Frontend Expo rodando na porta 8081
- ✅ Aplicativo acessível via web ou dispositivo móvel

---

**Desenvolvido com IA para gestão de condomínios** 🏢✨
