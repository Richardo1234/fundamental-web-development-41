//looping for ... in ...
const user = {
  username: "Ardo",
  email: "ardo@gmail.com",
};
for (let key in user) {
  console.log(key);
  console.log(user[key]);
}

//Destructuring Assingnment
// untuk mengeluarkan item/property dari dalam Array
const foods = ["Ayam Goreng", "Nasi Uduk", "Nasi Padang"];
const [food1, food2, food3] = foods;
console.log(food3);
console.log(food2);
console.log(food1);
// Object
{
  const studentPwd = {
    fullName: "Richardo Elkana Taigan",
    address: "jaktim",
    age: 27,
  };
  //penamaan destructuring dari Object harus sama dengan key di object itu ,dibolak balik juga gamasalah
  const { address, age, fullName } = studentPwd;
  console.log(address);
  console.log(age);
  console.log(fullName);
}
