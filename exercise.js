//nomor satu
function oddOrEven(num) {
  let result;
  if (num % 2 === 0) {
    result = `${num} is Even number`;
  }
  if (num % 2 === 1) {
    result = `${num}is Odd number`;
  }
  return result;
}

console.log(oddOrEven(24));
//nomor dua
function primeNumber(num) {
  let result;
  if (num <= 1) {
    return;
  }
  if (num === 2) {
    result = `${num} is a prime number`;
    return result;
  }
  if (num % 2 === 0) {
    result = `${num} is not a prime number`;
  } else {
    result = `${num} is a prime number`;
  }
  return result;
}
console.log(primeNumber(998));
//nomor 3

function sumNumber(n) {
  let acc = 0;
  for (let i = 1; i <= n; i++) {
    acc += i;
  }
  return acc;
}

console.log(sumNumber(3));

//nomor 4

function factorialNumber(n) {
  let acc = 1;
  for (let i = 1; i <= n; i++) {
    acc = i * acc;
  }
  return acc;
}

console.log(factorialNumber(6));

//nomor 5
function fibonacci(n) {
  const fibo = [0, 1];
  for (let i = 2; i <= n; i++) {
    fibo.push(fibo[i - 1] + fibo[i - 2]);
  }
  return fibo[fibo.length - 1];
}
console.log(fibonacci(15));
