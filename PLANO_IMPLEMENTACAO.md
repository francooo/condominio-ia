# 🏢 CondoIA - Plano de Implementação Multi-Tenant com Google Gemini

## 📊 Análise do Sistema Atual

### ✅ Já Implementado:
1. ✅ Estrutura Multi-Tenant (tenant_id em todas as tabelas)
2. ✅ Autenticação com JWT
3. ✅ Isolamento de dados por tenant
4. ✅ Tela de login
5. ✅ Painel administrativo
6. ✅ Upload e gestão de documentos
7. ✅ Chat com IA (atualmente OpenAI)

### 🔄 Necessita Ajustes:
1. 🔄 Migrar de OpenAI para Google Gemini
2. 🔄 Adicionar tela de cadastro de morador
3. 🔄 Adicionar campo "Multi Tenant ID" no cadastro
4. 🔄 Melhorar validação de tenant_id
5. 🔄 Ajustar contexto da IA para usar apenas dados do tenant

## 📋 Plano de Implementação

### Fase 1: Ajustes no Frontend (Telas)
- [ ] 1.1 Adicionar botão "Cadastrar-se" na tela de login
- [ ] 1.2 Criar tela de cadastro de morador
- [ ] 1.3 Adicionar campo "Multi Tenant ID" no cadastro
- [ ] 1.4 Validação de formulário de cadastro

### Fase 2: Ajustes no Backend (API)
- [ ] 2.1 Endpoint para validar se Tenant ID existe
- [ ] 2.2 Endpoint de registro com validação de tenant
- [ ] 2.3 Validação de email único por tenant
- [ ] 2.4 Melhorar isolamento de dados

### Fase 3: Migração para Google Gemini
- [ ] 3.1 Instalar SDK do Google Gemini
- [ ] 3.2 Criar serviço de integração com Gemini
- [ ] 3.3 Adaptar contexto para Gemini
- [ ] 3.4 Testar integração

### Fase 4: Segurança e Validações
- [ ] 4.1 Validação rigorosa de tenant_id em todas as rotas
- [ ] 4.2 Proteção contra prompt injection
- [ ] 4.3 Logs por tenant
- [ ] 4.4 Rate limiting por tenant

## 🚀 Início da Implementação

Vou começar pela **Fase 1** - Ajustes no Frontend.

---

**Status**: Aguardando aprovação para iniciar
**Tempo estimado**: 2-3 horas
**Prioridade**: Alta
