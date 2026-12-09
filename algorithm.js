const arr = [1, 2, 3, 4, 5];
function findHighest(arr) {
  let highest = -Infinity;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > highest) {
      highest = arr[i];
    }
  }
  return highest;
}
console.log(findHighest(arr));

/*
1.loop seluruh elemen 
2.jika elemen yang ditemukan paling besar ,bagaimana cara membandingkannya dengan elemen sebelumnya
3.dalam setiap loop angka terbesar kita simpan di satu variabel
4.
*/
//--watch di npm untuk biar ga perlu ulang
//kenapa harus pake ...
//jelaskan nanti
function nemuinHighest(...arr) {
  return Math.max(...arr);
}
console.log(nemuinHighest(...arr));
let highest = -Infinity;

function mapArr(arr) {
  arr.map((item) => {
    if (item > highest) {
      highest = item;
    }
  });
  return highest;
}
console.log(mapArr(arr));

// const mappedArray = arr.map()
//map buat array baru

