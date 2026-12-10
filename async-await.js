async function getPosts() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!res.ok) throw new Error("fetch failed!");
    const data = await res.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
}
getPosts();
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

async function main() {
  try {
    const res = await DeleteItem();
    console.log(res);
    const res1 = await DeleteItem();
    console.log(res1);
    const res2 = await DeleteItem();
    console.log(res2);
    const res3 = await GetItem();
    console.log(res3);
  } catch (error) {
    console.log(">>>>");
    console.log(error);
  }
}
main();
//JSON wajib petik dua