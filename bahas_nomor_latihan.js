function checkPrimeOrNot(number) {
  let isPrime = true;
  if (number <= 0) return;
  for (let i = 2; i < number; i++) {
    if (number % i === 0) {
      isPrime = false;
    }
    console.log("Bukan Prima");
  }
  if (isPrime === false) {
    console.log(`${number} is not a prime`);
  } else {
    console.log(`${number} is a prime number`);
  }
}

checkPrimeOrNot(3);

function sumToN(number) {
  let total = 0;
  for (let i = 1; i <= number; i++) {
    total += i;
  }
  return total;
}
console.log(sumToN(10));
console.log(sumToN(5));
//benerin
function fibonachi(number) {
  let firstNum = 1;
  let secondNum = 1;
  for (let i = 3; i < number; i++) {
    let now = firstNum + secondNum;
    firstNum = secondNum;
    secondNum = now;
  }
  return secondNow;
}
