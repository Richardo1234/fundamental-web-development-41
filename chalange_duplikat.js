//step -01 Deklarasikan Input

const phoneNumber = 12345678912345;
// step -02 ubah ke string
const phoneNumberToString = phoneNumber.toString();
//step -03 ambil digit phone number yang ingin ditampilkan
const showPhoneNumber = phoneNumberToString.slice(
  0,
  phoneNumberToString.length - 3,
);
console.log(`${showPhoneNumber}***`);
