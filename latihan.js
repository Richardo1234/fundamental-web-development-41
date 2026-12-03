const products = [
  { name: "Laptop", price: 1000 },
  { name: "Mouse", price: 20 },
  { name: "Keyboard", price: 50 },
  { name: "Monitor", price: 500 },
];

const products1 = [
  { name: "Mouse", price: "20" },
  { name: "Laptop", price: 100 },
  { name: "Keyboard", price: "50" },
];
function findHighestProduct(products) {
  if (products.length === 0) {
    return null;
  }
  const result = [];
  const error = [];
  let highest = 0;
  for (const product of products) {
    // console.log(typeof product.price)
    if (isNaN(product.price) || typeof product.price === "string") {
      error.push(product);
      continue;
    }
    if (parseInt(product.price) < 0) {
      error.push(product);
      continue;
    }

    if (parseInt(product.price) > highest) {
      highest = parseInt(product.price);
      result.push(product);
    }
  }
  //cek apakah ada isinya didalam array error jika ada return kan null;
  for(const item of error){
    if(error.includes(error)){

    }
  }
  if (result.length > 0) {
    return result;
  }

}

console.log(findHighestProduct(products1));
// PEKERJAAN RUMAH
