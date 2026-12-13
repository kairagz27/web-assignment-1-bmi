const express = require('express');
const path = require('node:path');
const { calculateBmi } = require('./bmi');
const { renderPage } = require('./page');

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.send(renderPage());
});

app.post('/calculate-bmi', (req, res) => {
  const { weight, height } = req.body || {};
  const result = calculateBmi(weight, height);

  if (result.error) {
    return res.status(400).send(renderPage(result));
  }

  res.send(renderPage(result));
});

app.listen(port, () => {
  console.log(`BMI Calculator: http://localhost:${port}`);
});
