const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'API is running successfully' });
});

// cria uma massa de dados com 5 produtos fictícios id,price e title
const produtos = [
  { id: 1, price: 10.99, title: 'Produto 1' },
  { id: 2, price: 20.99, title: 'Produto 2' },
  { id: 3, price: 30.99, title: 'Produto 3' },
  { id: 4, price: 40.99, title: 'Produto 4' },
  { id: 5, price: 50.99, title: 'Produto 5' }
];

app.get('/produtos', (req, res) => {
  res.json({ produtos });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
    console.log(`📊 Health check: http://localhost:${PORT}/health`);
  });
}

module.exports = app;