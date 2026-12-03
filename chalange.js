// 10 - 13 digit ga termasuk 62
//diganti ***
//12 - 15 digit

// input = type data number
// output = type data string

function hideThreeDigit(num) {
  //num disini number

  let number = String(num);
  let result;
  let endIndex;
  if (number.length < 12 || number.length > 15) {
    return null;
  }
  if (number.length >= 12 && number.length <= 15) {
    const lastThreeDigit = number.substring(-3);

    result = number.replace(lastThreeDigit, "***");
    endIndex = number.length - 3;
  }
  const showNumber = number.substring(0, endIndex);
  return `${showNumber}***`;
}

console.log(hideThreeDigit(123456789123456));

//.toString()
