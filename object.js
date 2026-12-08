const student = {
  greeting() {
    console.log("Hi jarvis");
  },
};
student.greeting();

const profile = new Object();
profile.name = "Richardo";
console.log(profile);

const mobil = {
  nama: "BMW",
  tahun: 1999,
};
console.log(mobil["nama"]);
console.log(mobil);
delete mobil.tahun;
console.log(mobil);
console.log(mobil.nama);

// OPPTIONAL CHAINING
const userData = {};
console.log(userData.address); //undefined
//(?.) akan memberhentikan saat isi objeknya yang dituju sudah ga ada datanya lagi atau undefined
//untuk mencegah error juga
//buat res dan req di backend
console.log(userData?.address?.province); //undefined

// Mutable vs Immutable
// ALERT mutable itu di non primitive Data Type
//mutable === bisa diubah - ubah
const buah = ["Anggur"];
buah.push("Nanas");
console.log(buah);
// ALERT Immutable itu di primiitive Data Type
let fullName = "Ardo";
fullName[0] = "R";
console.log("PRINT FULLNAME:");
console.log(fullName);
//...spread operator membuat array dan object bisa ga menyimpan data di penyimpanan yang sama;
const vegetables = ["Brokoli", "Sawi"];
const newVegetables = vegetables;
console.log("PRINT VEGETABLES YANG MUTABLE:");
console.log(newVegetables);
newVegetables.push("Kangkung");
console.log(newVegetables);
console.log(vegetables);
// spread operator (untuk menghindari reference data/type) (...) buat dia jadi immutable
{
  const vegetables = ["Brokoli", "Sawi"];
  const newVegetables = [...vegetables];
  newVegetables.push("Wortel");
  console.log(vegetables);
  console.log(newVegetables);

  const user = {
    username: "Ardo",
  };
  const newUser = { ...user };
  newUser.password = "12345";
  console.log(user);
  console.log(newUser);
}

