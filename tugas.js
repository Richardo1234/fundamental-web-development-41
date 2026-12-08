// name price diskon expiryDAte weight...
//buatkan classnya
// class foodBeverage{}

/* 
category: food & baverage, fashion, dan electronic
01- sebutkan property apa saja yang terdapat di tiap - tiap category product
category: food & baverage
-nameProduct
-price
-diskon
-expiryDate
-barcode
-weight
-CALORIES
-FLAVOUR
-CATEGORY
KERJAKAN LEBIH RUMIT LAGI

category: fashion
-nameProduct
-price
-diskon
-barcode
-color
-size
-madeFrom
-model
-MATERIAL
-BRAND
-CATEGORY
-GENDER

category: electronic
-nameProduct
-price
-diskon
-barcode
-size
-madeFrom
-Hardware
-VOLTAGE
-BRAND
-CATEGORY

02.Buatkan class untuk tiap tiap category tersebut
*/
class Product {
  constructor(nameProduct, price, diskon, category) {
    this.name_product = nameProduct;
    this.price = price;
    this.diskon = diskon;
    this.category = category;
  }
}
class FoodAndBaverage extends Product {
  constructor(
    nameProduct,
    price,
    diskon,
    category,
    expiryDate,
    barcode,
    weight,
    calories,
    flavour,

  ) {
    super(nameProduct, price, diskon, category);
    this.expiryDate = expiryDate;
    this.barcode = barcode;
    this.weight = weight;
    this.calories = calories;
    this.flavour = flavour;
  }

  set editPrice(editedPrice) {
    this.price = editedPrice;
  }
  get catchPrice() {
    return this.price;
  }
}

const foodArdo = new FoodAndBaverage(
  "Nasi Goreng",
  100000,
  0.2,
  "Makan Berat",
  "01/03/2028",
  "123890003",
  "200 gram",
  "100ccal",
  "Asin dan Manis"
);
foodArdo.editPrice = 200000;
console.log(foodArdo);
// category: fashion
// -nameProduct
// -price
// -diskon
// -barcode
// -color
// -size
// -madeFrom
// -model
// -MATERIAL
// -BRAND
// -CATEGORY
// -GENDER
class Fashion extends Product {
  constructor(
    nameProduct,
    price,
    diskon,
    category,
    barcode,
    color,
    size,
    madeFrom,
    model,
    material,
    brand,
    gender,
  ) {
    super(nameProduct, price, diskon, category);
    this.barcode = barcode;
    this.color = color;
    this.size = size;
    this.made_from = madeFrom;
    this.model = model;
    this.material = material;
    this.brand = brand;
    this.gender = gender;
  }
  set editPrice(editedPrice) {
    this.price = editedPrice;
  }
  get catchPrice() {
    return this.price;
  }

  set editColor(editedColor) {
    this.color = editedColor;
  }

  get catchNewColor() {
    return this.color;
  }
  set HitungHargaSetelahDiskon(Diskon) {
    this.diskon = this.price * Diskon;
  }
  get HargaSetelahDiskon() {
    return this.price - this.diskon;
  }
}

const fashionArdo = new Fashion(
  "Baju Kemeja",
  230000,
  0.1,
  "12345678",
  "black",
  "XXL",
  "China",
  "Lengan Pendek",
);
// console.log(fashionArdo);
fashionArdo.HitungHargaSetelahDiskon = 0.1;

console.log(fashionArdo.HargaSetelahDiskon);
// category: electronic
// -nameProduct
// -price
// -diskon
// -barcode
// -size
// -madeFrom
// -Hardware
class Electronic extends Product {
  constructor(
    nameProduct,
    price,
    diskon,
    category,
    barcode,
    size,
    madeFrom,
    model,
    hardware,
  ) {
    super(nameProduct, price, diskon, category);
    this.barcode = barcode;
    this.size = size;
    this.made_from = madeFrom;
    this.model = model;
    this.hardware = hardware;
  }
  set editPrice(editedPrice) {
    this.price = editedPrice;
  }
  get catchPrice() {
    return this.price;
  }

  set HitungHargaSetelahDiskon(Diskon) {
    this.diskon = this.price * Diskon;
  }
  get HargaSetelahDiskon() {
    return this.price - this.diskon;
  }
}
const electronicArdo = new Electronic(
  "PC",
  23000000,
  0.2,
  "Komputer",
  "12388933",
  "large",
  "China",
  "Rakitan",
  "AMD Radeon",
);
// console.log(fashionArdo);
electronicArdo.HitungHargaSetelahDiskon = 0.1;

console.log(electronicArdo.HargaSetelahDiskon);
console.log(electronicArdo);
