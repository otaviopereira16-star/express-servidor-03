const express = require('express');
const app = express();

// Rota principal (Home)
app.get('/', (req, res) => {
  res.send('Bem-vindo ao nosso site!');
});

// Rota Sobre
app.get('/sobre', (req, res) => {
  res.send('Somos uma empresa especializada em tecnologia.');
});

// Rota Contato
app.get('/contato', (req, res) => {
  res.send('Email: contato@empresa.com');
});

// Rota Serviços
app.get('/servicos', (req, res) => {
  res.send('Desenvolvimento web, Suporte técnico e Consultoria.');
});

// Inicializa o servidor na porta 3000
app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});
