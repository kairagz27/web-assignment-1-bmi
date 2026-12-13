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

module.exports = { calculateBmi };
