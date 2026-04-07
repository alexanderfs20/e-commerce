const express = require('express');

const app = express();
const port = 3000;

// Middleware untuk parsing JSON
app.use(express.json());

// Route dasar
app.get('/', (req, res) => {
  res.send('Selamat datang di E-commerce API!');
});

// Route contoh untuk produk
app.get('/api/products', (req, res) => {
  res.json([
    { id: 1, name: 'Produk 1', price: 100000 },
    { id: 2, name: 'Produk 2', price: 200000 }
  ]);
});

// Jalankan server
app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});

