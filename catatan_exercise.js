// EXERCISE 1
//FIND Lowest and Highest
//nomor 1
function findLowestAndHighest(numbers) {
  let lowest = numbers[0];
  let highest = numbers[0];
  let totalNumbers = numbers[0];

  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < lowest) lowest = numbers[i];
    if (numbers[i] > highest) highest = numbers[i];
    totalNumbers += numbers[i];
  }
  return `Lowest number is ${lowest}. Highest number is ${highest}.Average number is ${totalNumbers / numbers.length}`;
}

function findLowestAndHighestWithSort(numbers) {
  let numbersSorted = numbers.sort((a, b) => a - b);
  let numbersReduced = numbers.reduce(
    (PrevValue, currentValue) => PrevValue + currentValue,
    0,
  );
  let lowest = numbersSorted[0];
  let highest = numbersSorted[numbers.length - 1];
  let average = numbersReduced / numbers.length;

  return `Lowest number is ${lowest}. Highest number is ${highest}.Average number is ${average}`;
}

console.log(findLowestAndHighest([3, 2, 1, 4, 5, 6, 10]));
console.log(findLowestAndHighestWithSort([3, 2, 1, 4, 5, 6, 10]));

//nomor 2
function joinArrayToString(arrStr) {
  // 1. mengeluarkan index terakhir
  let lastString = arrStr.pop();
  //gabungkan itemnya
  return `${arrStr.join(", ")}, and ${lastString}`;
}
console.log(
  joinArrayToString(["Anggur", "Jeruk", "Nanas", "Mangga", "Stroberi"]),
);

function concatArrayStringWithoutMethod(arrStr) {
  let concateStr = "";
  //for Each ada index nya
  arrStr.forEach((val, idx) => {
    if (idx === arrStr.length - 1) {
      concateStr += `and ${val}`;
    } else {
      concateStr += `${val}, `;
    }
  });
  return concateStr;
}
console.log(
  concatArrayStringWithoutMethod([
    "Anggur",
    "Jeruk",
    "Nanas",
    "Mangga",
    "Stroberi",
  ]),
);
//.map hasilin array baru
//.forEach atau .for...Of...
//nomor 3

// pake .sort().

//nomor 4
// SUM to Array
function sumToArray(arr1, arr2) {
  const sumArr = [];
  for (let i = 0; i < arr1.length; i++) {
    sumArr.push(arr1[i] + arr2[i]);
  }
  return sumArr;
}
console.log(sumToArray([1, 2, 3], [3, 2, 1]));
function sumWithMap(arr1, arr2) {
  const sumArr = arr1.map((item, index) => {
    return item + arr2[index];
  });
  return sumArr;
}
console.log(sumWithMap([1, 2, 3], [3, 2, 1]));
//nomor 5
// .includes

function addItemArray(arr, numMax) {
  if (arr.includes(numMax) === false) arr.push(numMax);
  return arr;
}
console.log(addItemArray([1, 2, 3, 4], 4));
console.log(addItemArray([1, 2, 3, 4], 7));
//EXERCISE 2
//nomor 1
function sumItemOfNumber(mixArray) {
  let totalNumber = 0;
  for (const value of mixArray) {
    if (typeof value === "number") {
      totalNumber += value;
    }
  }
  return totalNumber;
}
console.log(sumItemOfNumber(["3", 1, "string", null, false, undefined, 2]));
//nomor 2
// ...lewati
// cari last index of dan index of
// FIND DUPLIKAT ITEM
function findDuplicateItem(arrNumbers) {
  const duplicatesNumber = [];
  arrNumbers.forEach((value) => {
    if (
      duplicatesNumber.includes(value) === false &&
      arrNumbers.indexOf(value) !== arrNumbers.lastIndexOf(value)
    ) {
      duplicatesNumber.push(value);
    }
  });
  return duplicatesNumber;
}
console.log(findDuplicateItem([1, 2, 2, 2, 3, 3, 4, 5, 5]))
//nomor 3
//nomor 4

//nomor 5
