// CLASS        :Template untuk membuat objek
class User {
  username = "";
  email = "";
  address = "";
  constructor(username, email) {
    this.username = username;
    this.email = email;
  }
  addAddress(newAddress) {
    this.address = newAddress;
  }
  greeting() {
    console.log(`Hello ${this.username}!`);
  }
}

const user_ardo = new User("Ardo", "ardo@hgmail.com");
const user_elkana = new User("Elkana", "elkana@gmail.com");
console.log(user_ardo);
console.log(user_elkana);
user_ardo.addAddress("Bogor");
user_elkana.addAddress("Depok");
console.log(user_ardo);
console.log(user_elkana);
user_ardo.greeting();
user_elkana.greeting();
// Encapsulasion
//  private => (#) symbol
//Object.freeze(this) => harus ada tambahan this didalamnya
// Setter untuk merubah nilai dari private
// Getter untuk mengambil nilai dari private
class BankAccount {
  fullName = "";
  #balance = "";

  //Object.freeze(this) digunakan untuk ngunci this nya hanya boleh yanng dinisiasiin saja ga bisa di tambah
  constructor(fullName1, initBalance) {
    this.fullName = fullName1;
    this.#balance = initBalance;
    Object.freeze(this);
  }
  //  set membuat => newBalance masukkan dari luar
  set updateBalance(newBalance) {
    if (newBalance <= 0) return;
    this.#balance += newBalance;
  }
  //get membuat => membaca this.#balance yang udah dibuat
  get readBalance() {
    return this.#balance;
  }
}
//ini menginisiasi class kedalam user01
const user01 = new BankAccount("Richardo Elkana Tarigan", 1000000);
// user.balance = -999;
//masukkan ke set updateBalance dengan arg newBalance
user01.updateBalance = 500000;
//hanya bisa pake readBalance karena dia udah kelock dengan (#) dan hanya bisa diambil lewat method yang ada get nya.

console.log(user01.readBalance);
//Ini buktinya kalo balance ga bisa diakses lewat user01 atau hasil cetakan manual
console.log(user01);
