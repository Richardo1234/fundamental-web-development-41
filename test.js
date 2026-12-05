// const nomorProdukInput = 2;
// const productName = [
//   "Indomie Goreng",
//   "Pepsodent",
//   "Cheetos",
//   "Oatside",
//   "Sari Roti",
// ];
// const productsPrice = [3100, 19000, 11000, 9800, 4500];
// const productsStock = [200, 125, 300, 100, 350];

function chekcout(nomorProdukInput) {
  const productName = [
    "Indomie Goreng",
    "Pepsodent",
    "Cheetos",
    "Oatside",
    "Sari Roti",
  ];
  const productsPrice = [3100, 19000, 11000, 9800, 4500];
  const productsStock = [200, 125, 300, 100, 350];
  let print;
  for (let i = 1; i <= productName.length; i++) {
    if (Number(nomorProdukInput) === i) {
      print = `${productName[i - 1]}: Rp.${productsPrice[i - 1]} (${productsStock[i - 1]}Pcs)`;
    }
  }
  return print;
}

console.log(chekcout(2));
