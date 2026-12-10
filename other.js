//export bisa dibuat variabel object funct atau sebagainya

// nama export default saat di import harus di depan setelah import biasa

//kalo export default lebih dari satu kali bisa error

export function Greeting() {
  console.log("Greeting");
}

export const URL = "ardo.json";

export default function Profile() {
  console.log("Profile");
}

function sum(num1, num2) {
  return num1 + num2;
}
