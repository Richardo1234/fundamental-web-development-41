// Ex 1
// num 1
// benerin
function convertExcel(str) {
  
}
//benerin
const arr = [2, 2, 1];
const arr_2 = [4, 1, 2, 1, 2];
const arr_3 = [1];
// function findSingleNum(arr) {
//   if (arr.length === 1) {
//     return arr[0];
//   }
//   const result = arr.filter((item, index) => {
//     if(arr.indexOf(item) === index){
//         return item;
//     }
//   });
//   return result;
// }
function findSingleNum(arr) {
  //   const str = arr.join(",");
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr.lastIndexOf(arr[i]) === i) {
      result.push(arr[i]);
    } else {
      return;
    }
  }
  return result;
}

function findSingleNum1(arr) {
  const container = [];
  const result = arr.filter((value, index) => {
    if (arr.lastIndexOf(value) !== index) {
      container.push(value);
    }
  });
  return container;
}
console.log("Coba");
console.log(findSingleNum1(arr));
//nomor 2
// clear
function anagram(string_1, string_2) {
  for (let i = 0; i < string_2.length; i++) {
    if (!string_1.includes(string_2[i])) {
      return false;
    } else {
      return true;
    }
  }
}

console.log(anagram("rat", "car"));
// nomor 3
function jumlahStep(n) {
  // pembatasnya satu step atau dua step
}
console.log("KERJAIN ENTAR");

// EX 2
function kemunculanKelipatanDua(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
    }
  }
}
console.log("KERJAIN NANTI");

//romawi

//pascal triangle
function pascalTriangle(n) {
  const container = [];
}
console.log("kerjain nanti");

function hitungUntungTerbesar(arr) {
  for (let i = 0; i < arr.length; i++) {
    let profit = arr[i + 1] - arr[i];
    if (arr[i] < arr[i + 1] && profit > 0) {
      return arr[i + 1];
    } else {
      return 0;
    }
  }
}

console.log(hitungUntungTerbesar([7, 1, 5, 3, 6, 4]));
console.log(hitungUntungTerbesar([7, 6, 4, 3, 1]));
//masih return 0 yang if atas
