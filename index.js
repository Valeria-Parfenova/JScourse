const multiply = (value, multiplier = 2) => value * multiplier;

const multiply2 = (value, multiplier = multiply(value)) => value * multiplier;
console.log(multiply2(9));
