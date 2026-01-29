// Teste simples para verificar se o servidor pode iniciar
import express from 'express';
import pg from 'pg';

console.log('✅ Express importado com sucesso');
console.log('✅ pg importado com sucesso');

const app = express();
const port = 5000;

app.get('/test', (req, res) => {
    res.json({ message: 'Servidor funcionando!' });
});

app.listen(port, () => {
    console.log(`✅ Servidor rodando na porta ${port}`);
    console.log(`   Acesse: http://localhost:${port}/test`);
});
