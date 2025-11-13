const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// ==========================================================
//           AQUI ESTÃO OS DADOS CORRIGIDOS
// ==========================================================
const missoes = [
    {
        id: 1,
        titulo: "Missão 7 - API de Piadas", // CORRIGIDO
        tecnologias: ["Node.js", "Express", "JSON"],
        aprendizado: "Entendi o que é um servidor, como criar um endpoint GET, e o conceito de requisição/resposta. Manipulação de dados em memória e retorno JSON.",
        temas: ["Servidores Web", "APIs REST (GET)", "Node.js Básico"]
    },
    {
        id: 2,
        titulo: "Missão 8: Mestre dos Dados (CRUD com Airtable)", // CORRIGIDO
        tecnologias: ["Node.js", "Express", "Airtable", "CRUD"],
        aprendizado: "Desenvolvi uma API RESTful completa (CRUD), conectando a um banco de dados real. Aprendi sobre persistência de dados, modelagem e verbos HTTP (POST, GET, PUT, DELETE).",
        temas: ["CRUD", "Bancos de Dados", "Persistência de Dados", "APIs REST Completas"]
    },
    {
        id: 3,
        titulo: "Missão 10 – A Grande Conexão", // CORRIGIDO
        tecnologias: ["Full-Stack", "JavaScript", "Fetch API", "Node.js", "Integração"],
        // DESCRIÇÃO ATUALIZADA
        aprendizado: "Conectar os dois mundos: fazer o frontend consumir dados de um backend (API) construído em uma missão anterior. O foco é praticar o fluxo de dados completo, desde o clique do usuário até a consulta ao banco de dados e o retorno da informação para a tela.",
        temas: ["Integração Full Stack", "Fetch API", "Consumo de API", "Fluxo de Dados"]
    }
];
// ==========================================================

// Configura o Express para servir arquivos estáticos (CSS, JS do frontend)
app.use(express.static(__dirname));

// Rota principal que serve o seu portfólio
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Rota da API que serve os dados das missões
app.get('/api/missoes', (req, res) => {
    res.json(missoes);
});

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor do portfólio rodando!`);
});