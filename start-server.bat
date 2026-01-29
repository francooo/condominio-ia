@echo off
echo ========================================
echo 🏢 Iniciando Servidor Backend
echo ========================================
echo.

REM Definir variáveis de ambiente
set PORT=5000

REM Verificar se o banco está rodando
docker ps | findstr "condominio-ia-db" >nul 2>&1
if errorlevel 1 (
    echo ⚠️  Banco de dados não está rodando!
    echo    Iniciando banco de dados...
    docker start condominio-ia-db >nul 2>&1
    if errorlevel 1 (
        echo ❌ Erro ao iniciar banco de dados!
        echo    Execute: docker run -d --name condominio-ia-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=condominio_ia -p 5432:5432 postgres:15-alpine
        pause
        exit /b 1
    )
    timeout /t 3 /nobreak >nul
)

echo ✅ Banco de dados rodando
echo.
echo 🚀 Iniciando servidor na porta %PORT%...
echo.

REM Executar o servidor
npx tsx server/index.ts

pause
