@echo off
echo ========================================
echo 🏢 Condominio IA - Script de Inicializacao
echo ========================================
echo.

echo 1️⃣ Verificando Docker...
docker ps >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker nao esta rodando!
    echo    Por favor, inicie o Docker Desktop e execute este script novamente.
    pause
    exit /b 1
)
echo ✅ Docker esta rodando!
echo.

echo 2️⃣ Verificando banco de dados...
docker ps -a --filter "name=condominio-ia-db" --format "{{.Names}}" | findstr "condominio-ia-db" >nul 2>&1
if errorlevel 1 (
    echo    Criando novo container PostgreSQL...
    docker run -d --name condominio-ia-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=condominio_ia -p 5432:5432 postgres:15-alpine
    echo ✅ Banco de dados criado e iniciado!
    echo    Aguardando PostgreSQL inicializar...
    timeout /t 5 /nobreak >nul
) else (
    echo    Container ja existe. Iniciando...
    docker start condominio-ia-db
    echo ✅ Banco de dados iniciado!
)
echo.

echo 3️⃣ Executando migracoes do banco de dados...
call npm run db:push
echo.

echo 4️⃣ Proximos passos:
echo.
echo    Para iniciar o BACKEND, execute em um terminal:
echo    npm run server:dev
echo.
echo    Para iniciar o FRONTEND, execute em OUTRO terminal:
echo    npm run expo:dev
echo.
echo 🎉 Configuracao concluida!
echo.
pause
