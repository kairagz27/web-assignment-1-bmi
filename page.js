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

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>BMI Calculator</title>
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <main class="card">
    <p class="eyebrow">WEB PROGRAMMING · ASSIGNMENT 01</p>
    <h1>BMI Calculator</h1>
    <p class="intro">Enter your weight in kilograms and your height in meters.</p>
    <form action="/calculate-bmi" method="post">
      <div class="fields">
        <div>
          <label for="weight">Weight (kg)</label>
          <input id="weight" name="weight" type="number" min="0.000001" step="any" inputmode="decimal" placeholder="70" required>
        </div>
        <div>
          <label for="height">Height (m)</label>
          <input id="height" name="height" type="number" min="0.000001" step="any" inputmode="decimal" placeholder="1.75" required>
        </div>
      </div>
      <button type="submit">Calculate BMI</button>
    </form>
    ${output}
    <footer>BMI = weight ÷ height²</footer>
  </main>
</body>
</html>`;
}

module.exports = { renderPage };
