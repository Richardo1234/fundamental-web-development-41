// masi aman karena getItem waktunya lebih cepat dari Delete Item
const carts = ["kaos", "celana", "sepatu"];
function DeleteItem() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (carts.length === 0)
        return reject("cannot delete data.Cart already empty!");
      carts.pop();
      return resolve("Delete item success");
    }, 2000);
  });
}

function GetItem() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (carts.length > 0) return resolve(carts);

      return reject("Carts already empty!");
    }, 1000);
  });
}

DeleteItem()
  .then((res) => {
    console.log(".then");
    console.log(res);

    return GetItem();
  })
  .then((res) => {
    console.log(".then GetItem");
    console.log(res);
  })
  .catch((err) => {
    console.log(".catch");
    console.log(err);
  });
