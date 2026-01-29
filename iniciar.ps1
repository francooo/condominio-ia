# Script para iniciar o projeto Condomínio IA
# Execute este script após iniciar o Docker Desktop

Write-Host "🏢 Condomínio IA - Script de Inicialização" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# Verificar se o Docker está rodando
Write-Host "1️⃣  Verificando Docker..." -ForegroundColor Yellow
$dockerRunning = docker ps 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Docker não está rodando!" -ForegroundColor Red
    Write-Host "   Por favor, inicie o Docker Desktop e execute este script novamente." -ForegroundColor Red
    exit 1
}
Write-Host "✅ Docker está rodando!" -ForegroundColor Green
Write-Host ""

# Verificar se o container já existe
Write-Host "2️⃣  Verificando banco de dados..." -ForegroundColor Yellow
$containerExists = docker ps -a --filter "name=condominio-ia-db" --format "{{.Names}}" 2>&1

if ($containerExists -eq "condominio-ia-db") {
    Write-Host "   Container já existe. Iniciando..." -ForegroundColor Yellow
    docker start condominio-ia-db | Out-Null
    Write-Host "✅ Banco de dados iniciado!" -ForegroundColor Green
} else {
    Write-Host "   Criando novo container PostgreSQL..." -ForegroundColor Yellow
    docker run -d --name condominio-ia-db `
        -e POSTGRES_PASSWORD=postgres `
        -e POSTGRES_DB=condominio_ia `
        -p 5432:5432 `
        postgres:15-alpine | Out-Null
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Banco de dados criado e iniciado!" -ForegroundColor Green
        Write-Host "   Aguardando PostgreSQL inicializar..." -ForegroundColor Yellow
        Start-Sleep -Seconds 5
    } else {
        Write-Host "❌ Erro ao criar banco de dados!" -ForegroundColor Red
        exit 1
    }
}
Write-Host ""

# Executar migrações
Write-Host "3️⃣  Executando migrações do banco de dados..." -ForegroundColor Yellow
npm run db:push
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Migrações executadas com sucesso!" -ForegroundColor Green
} else {
    Write-Host "⚠️  Aviso: Erro ao executar migrações. Continuando..." -ForegroundColor Yellow
}
Write-Host ""

# Instruções finais
Write-Host "4️⃣  Próximos passos:" -ForegroundColor Yellow
Write-Host ""
Write-Host "   Para iniciar o BACKEND, execute em um terminal:" -ForegroundColor Cyan
Write-Host "   npm run server:dev" -ForegroundColor White
Write-Host ""
Write-Host "   Para iniciar o FRONTEND, execute em OUTRO terminal:" -ForegroundColor Cyan
Write-Host "   npm run expo:dev" -ForegroundColor White
Write-Host ""
Write-Host "🎉 Configuração concluída!" -ForegroundColor Green
Write-Host ""
