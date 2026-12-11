"use strict";

function solveEquation(a, b, c) {
  let arr = [];
  const d = b ** 2 - 4 * a * c;

  if (d < 0) {
    return arr;
  } else if (d === 0) {
    arr.push(-b / (2 * a));
    return arr;
  } else {
    const sqrtD = Math.sqrt(d);
    arr.push((-b + sqrtD) / (2 * a));
    arr.push((-b - sqrtD) / (2 * a));
    return arr;
  }
}

function calculateTotalMortgage(percent, contribution, amount, countMonths) {
  const monthlyPercent = percent / 100 / 12;
  const loanBody = amount - contribution;

  if (loanBody <= 0) {
    return 0;
  }

  const monthlyPayment =
    loanBody *
    (monthlyPercent +
      monthlyPercent / ((1 + monthlyPercent) ** countMonths - 1));
  const totalSum = monthlyPayment * countMonths;

  return Number(totalSum.toFixed(2));
}
