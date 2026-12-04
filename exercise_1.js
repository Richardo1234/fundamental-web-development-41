//exrecise pemanasan
function triangleNumber(height) {
  let triangle = "";
  const simpan = [];
  let save;
  for (let j = 1; j <= height; j++) {
    simpan.push(j);
  }
  for (let i = 0; i < simpan.length; i++) {
    triangle += `${simpan.slice(0, i + 1).join(" ")}\n`;
  }

  console.log(triangle);
}
triangleNumber(5);
//exercise pemanasan pseudocode
function findHighestValue(arr) {
  let highest = 0;
  for (let i = 0; i < arr.length; i++) {
    if (highest < arr[i]) {
      highest = arr[i];
    }
  }
  return highest;
}

console.log(findHighestValue([10, 55, 79, 32]));

//nomor 1
// PERLU DI BENERIN BIAR GA MANUAL
function triangleNum0(height) {
  const arr = [];
  let triangle = "";
  for (let i = 1; i <= 10; i++) {
    arr.push(String(i).padStart(2, "0"));
  }
  //sebagai increment

  //   for(let j = 1; j <= height;j++){
  const simpan_1 = arr.slice(0, 1).join(" ");
  const simpan_2 = arr.slice(1, 3).join(" ");
  const simpan_3 = arr.slice(3, 6).join(" ");
  const simpan_4 = arr.slice(6, 10).join(" ");

  triangle += `${simpan_1}\n${simpan_2}\n${simpan_3}\n${simpan_4}\n`;
  //   }

  console.log(triangle);
}
console.log("\n");
triangleNum0(4);

//nomor 2
function fizzBuzz(n) {
  const arr = [];
  for (let i = 1; i <= n; i++) {
    arr.push(i);
  }
  for (let j = 0; j < arr.length; j++) {
    if (arr[j] % 3 === 0 && arr[j] % 5 === 0) {
      arr[j] = "FizzBuzz";
    }
    if (arr[j] % 3 === 0) {
      arr[j] = "Fizz";
    }
    if (arr[j] % 5 === 0) {
      arr[j] = "Buzz";
    }
  }
  console.log(arr);
}
fizzBuzz(15);

//nomor 3
function calculateBMI(weight, height) {
  let calBMI = weight / height ** 2;
  //   console.log(calBMI)
  if (calBMI > 39.9) {
    return "obesity";
  } else if (calBMI >= 30.0 && calBMI <= 39.9) {
    return "very overweight";
  } else if (calBMI >= 25.0 && calBMI <= 29.9) {
    return "overweight";
  } else if (calBMI >= 18.5 && calBMI <= 24.9) {
    return "ideal";
  } else if ((calBMI = 1 && calBMI < 18.5)) {
    return "less weight";
  }
}

console.log(calculateBMI(95, 1.63));

//nomor 4
function evenNumber(arr) {
  const arrSimpan = [];
  for (const item of arr) {
    if (item % 2 === 0) {
      arrSimpan.push(item);
    }
  }
  return arrSimpan;
}
console.log(evenNumber([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));
//nomor 5
function strToArr(str) {
  return str.split(" ");
}
console.log(strToArr("Hello Awkarin"));
