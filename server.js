const express = require('express');
const path = require('node:path');
const fs = require('node:fs');

const app = express();
const port = 3000;
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

function isPositiveNumber(value) {
  return typeof value === 'string' &&
    value.trim() !== '' &&
    Number.isFinite(Number(value)) &&
    Number(value) > 0;
}

function calculateBmi(weightInput, heightInput) {
  if (!isPositiveNumber(weightInput) || !isPositiveNumber(heightInput)) {
    return { error: 'Enter a positive number for both weight and height.' };
  }

  const weight = Number(weightInput);
  const height = Number(heightInput);
  const bmi = weight / height ** 2;

  if (!Number.isFinite(bmi) || bmi <= 0) {
    return { error: 'These values are out of range. Check the units and try again.' };
  }

  if (bmi < 18.5) return { bmi, category: 'Underweight', color: 'underweight' };
  if (bmi < 25) return { bmi, category: 'Normal weight', color: 'normal' };
  if (bmi < 30) return { bmi, category: 'Overweight', color: 'overweight' };
  return { bmi, category: 'Obese', color: 'obese' };
}

function renderPage(result = {}) {
  let output = '';

  if (result.error) {
    output = `<p class="message error" role="alert">${result.error}</p>`;
  } else if (result.category) {
    output = `<section class="message ${result.color}" aria-label="BMI result">
      <span>Your BMI</span>
      <strong>${result.bmi.toFixed(2)}</strong>
      <span>${result.category}</span>
    </section>`;
  }

  return html.replace('{{result}}', output);
}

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
