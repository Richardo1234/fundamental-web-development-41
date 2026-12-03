// for (let i = 0; i <= 10; i++) {
//   if (i === 7) break;
//   console.log(i);
// }

const randomStr = "Belajar WebDev";
//for ... of bisa diterapkan ke string walaupun basicnya array
for (const str of randomStr) {
  console.log(str);
}

//buatkan logika indexOf menggunakan looping
//input
let randomString = "Belajar";
let findChar = "a";

for (let i = 0; i < randomString.length; i++) {
  if (randomString[i] === findChar) {
    console.log(i);
    break;
  }
}

function nemu(randStr, num) {
  for (let i = 0; i < randStr.length; i++) {
    if (i >= 0 && i < num) {
      continue;
    }
    console.log(i);
    if (i === num) break;
  }
}

nemu("Belajar", 4);
