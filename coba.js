const products = [
  {
    name: "Apel",
    price: 15000,
    stock: 15,
  },
  {
    name: "Anggur",
    price: 55000,
    stock: 10,
  },
  {
    name: "Jeruk",
    price: 25000,
    stock: 25,
  },
];
function purchase(nomorProdukInput, quantityNumber) {
  
  for (let i = 0; i < products.length; i++) {
    if (
      Number(nomorProdukInput) < 1 ||
      Number(nomorProdukInput) > products.length
    ) {
      alert("Product not Found");

    }
    if (
      Number(nomorProdukInput) === i + 1 &&
      Number(quantityNumber) <= products[i].stock
    ) {
      alert(`${products[i].name} x ${products[i].stock}: Rp.${(products[i].price * Number(quantityNumber)).toLocaleString("id-ID")}`);
    }
    if (
      Number(nomorProdukInput) === i + 1 &&
      Number(quantityNumber) > products[i].stock
    ) {
      alert(`Insufficient product stock!`);
    }
  }
  
}

console.log(purchase(-1, 2));
