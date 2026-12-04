function triangleNum0(height) {
  const arr = [];
  let triangle = "";
  for (let i = 1; i <= 10; i++) {
    arr.push(String(i).padStart(2, "0"));
  }
  //sebagai increment

  //   for(let j = 1; j <= height;j++){
  const simpan_1 = arr.slice(0, 1).join(" ");
  const simpan_2 = arr.slice(1, 3).join(" ");
  const simpan_3 = arr.slice(3, 6).join(" ");
  const simpan_4 = arr.slice(6, 10).join(" ");

  triangle += `${simpan_1}\n${simpan_2}\n${simpan_3}\n${simpan_4}\n`;
  //   }

  console.log(triangle);
}
triangleNum0(4);
