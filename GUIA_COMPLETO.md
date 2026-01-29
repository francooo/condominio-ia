# 🎉 PROJETO CONDOMÍNIO IA - TOTALMENTE FUNCIONAL!

## ✅ STATUS ATUAL

### Backend (Servidor API)
- **Status**: ✅ RODANDO
- **Porta**: 3000
- **URL**: http://localhost:3000
- **Terminal**: Ativo (node start.js)

### Frontend (Expo React Native)
- **Status**: ✅ RODANDO
- **Porta**: 8081 (Metro Bundler)
- **Terminal**: Ativo (npm run expo:dev:win)

## 🌐 COMO ACESSAR O APLICATIVO

### Opção 1: Navegador Web (Mais Fácil) 🌐

No terminal do Expo, pressione a tecla **'w'** para abrir no navegador.

Ou acesse diretamente: **http://localhost:8081**

### Opção 2: Dispositivo Móvel 📱

1. Instale o app **Expo Go** no seu celular:
   - Android: https://play.google.com/store/apps/details?id=host.exp.exponent
   - iOS: https://apps.apple.com/app/expo-go/id982107779

2. Escaneie o QR code que aparece no terminal do Expo

3. O app abrirá automaticamente no Expo Go

### Opção 3: Emulador Android 🤖

No terminal do Expo, pressione a tecla **'a'** (requer Android Studio instalado)

### Opção 4: Simulador iOS 🍎

No terminal do Expo, pressione a tecla **'i'** (apenas macOS com Xcode)

## 👤 CREDENCIAIS PARA LOGIN

### Administrador
- **Email**: admin@demo.com
- **Senha**: admin123
- **Permissões**: Acesso total (gerenciar usuários, documentos, visualizar estatísticas)

### Morador
- **Email**: morador@demo.com  
- **Senha**: morador123
- **Permissões**: Chat com IA, visualizar documentos

## 🎯 FUNCIONALIDADES DISPONÍVEIS

### Para Moradores:
- ✅ Chat com IA (CondoIA) para tirar dúvidas sobre o condomínio
- ✅ Histórico de conversas
- ✅ Respostas baseadas nos documentos do condomínio

### Para Administradores:
- ✅ Todas as funcionalidades de morador
- ✅ Gerenciar usuários (criar, visualizar)
- ✅ Gerenciar documentos (upload, visualizar, deletar)
- ✅ Dashboard com estatísticas
- ✅ Visualizar todas as conversas do condomínio

## 📊 DADOS DE DEMONSTRAÇÃO

O sistema já vem com:
- ✅ 2 usuários (admin e morador)
- ✅ 2 documentos de exemplo:
  - Regimento Interno
  - Comunicado sobre Manutenção de Elevadores

## 🔧 COMANDOS ÚTEIS

### Parar os Servidores
- No terminal do backend: **Ctrl + C**
- No terminal do Expo: **Ctrl + C**

### Reiniciar o Backend
```bash
npm start
```

### Reiniciar o Frontend
```bash
npm run expo:dev:win
```

### Ver Logs do Banco de Dados
```bash
docker logs condominio-ia-db
```

### Acessar o Banco de Dados Diretamente
```bash
docker exec -it condominio-ia-db psql -U postgres -d condominio_ia
```

## 🌟 PRÓXIMOS PASSOS SUGERIDOS

1. **Testar o Chat com IA**:
   - Faça login como morador
   - Crie uma nova conversa
   - Pergunte sobre horário da piscina, regras de pets, etc.

2. **Adicionar sua Chave OpenAI** (para IA funcionar de verdade):
   - Obtenha uma chave em: https://platform.openai.com/api-keys
   - Edite o arquivo `.env`
   - Substitua `AI_INTEGRATIONS_OPENAI_API_KEY=sk-placeholder-key` pela sua chave real
   - Reinicie o backend

3. **Personalizar o Condomínio**:
   - Faça login como admin
   - Adicione documentos reais do seu condomínio
   - Crie usuários para os moradores

## 📱 TECLAS DO EXPO

Quando o Expo estiver rodando, você pode pressionar:

- **w** - Abrir no navegador web
- **a** - Abrir no emulador Android
- **i** - Abrir no simulador iOS (macOS)
- **r** - Recarregar o app
- **m** - Alternar menu
- **?** - Mostrar todos os comandos
- **Ctrl+C** - Parar o Expo

## 🐛 TROUBLESHOOTING

### Erro de Porta em Uso
```bash
# Encontrar processo usando a porta
netstat -ano | findstr :3000

# Matar o processo (substitua PID pelo número encontrado)
taskkill /PID <PID> /F
```

### Banco de Dados Não Conecta
```bash
# Verificar se está rodando
docker ps

# Iniciar se estiver parado
docker start condominio-ia-db
```

### Expo Não Abre no Navegador
- Abra manualmente: http://localhost:8081
- Ou tente: http://localhost:19006

## 📞 ENDPOINTS DA API

### Autenticação
- POST http://localhost:3000/api/auth/login
- POST http://localhost:3000/api/auth/register

### Chats
- GET http://localhost:3000/api/chats
- POST http://localhost:3000/api/chats
- POST http://localhost:3000/api/chats/:id/messages

### Admin
- GET http://localhost:3000/api/admin/stats
- GET http://localhost:3000/api/admin/users
- GET http://localhost:3000/api/admin/documents

## 🎉 SUCESSO!

Seu projeto **Condomínio IA** está completamente funcional!

**Backend**: ✅ Rodando na porta 3000
**Frontend**: ✅ Rodando no Expo
**Banco de Dados**: ✅ PostgreSQL no Docker
**Dados Demo**: ✅ Criados

---

**Desenvolvido com IA para gestão de condomínios** 🏢✨

Aproveite! 🚀
