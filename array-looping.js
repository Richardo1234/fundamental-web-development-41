//.forEach tidak bisa return array baru
// const temporary = Array.map...
// temporary menjadi undefined
// arr.forEach((value,index) => {console.log(value) console.log(index)})

// .map bisa mereturn array baru
// arr.map((item,index) => {return `${item} ${index}`})
//.map return number*2 menggunakan .map menghasilkan array baru

//.filter
// fungsinya untuk memnghitung array tanpa perlu kawatir arr hasil ga sama dengan arr input

const num = [1, 2, 3, 4, 5];
const findNum = num.filter((num1, index) => {
  if (num1 === 1) {
    return num1;
  }
});
console.log(findNum);

const numLat = num.every((num) => num > 3);

console.log(numLat);

const numLat1 = num.some((num) => num > 3);

console.log(numLat1);
