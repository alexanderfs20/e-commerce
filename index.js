const express = require('express');

const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/about', (req, res) => {
  res.send('About me...');
});

app.get('/users/:userId', (req, res) => {
  const id = req.params.userId;
  res.send(`User ID: ${id}`);
});

app.get('/users', (req, res) => {
    const offset = req.query.offset;
    const limit = req.query.limit;
    res.send(`Query offset: ${offset} and limit: ${limit}`);
});

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});