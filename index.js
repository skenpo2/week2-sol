require('dotenv').config();

const express = require('express');

const app = express();

app.use(express.json()); //middleware

app.use((req, res, next) => {
  console.log(req.url, req.method, req.body);
  next();
});

app.get('/', (req, res) => {
  return res.send('<h1> My Week 2 API! </h1>');
});

app.post('/user', (req, res) => {
  const user = req.body;

  return res.send(`Hello, ${user.name}`);
});

app.get('/user/:userId', (req, res) => {
  const id = req.params.userId;
  return res.send(`User ${id} Profile`);
});
const port = process.env.PORT;

app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});
