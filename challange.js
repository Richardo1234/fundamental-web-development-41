let totalPrice = 210000;
const isMember = true;
let discount;
let payment;
let persentase;
const minPurchase = 200000;
//menambahkan diskon ,potngan,dan pembayaran yang bisa diperbarui
//bisa juga pake console.log tiap sarang if nya
if (totalPrice >= minPurchase && isMember === true) {
  persentase = 0.05;
  discount = totalPrice * 0.05;
  payment = totalPrice - discount;
} else if (totalPrice >= minPurchase && isMember === false) {
  persentase = 0.03;
  discount = totalPrice * 0.03;
  payment = totalPrice - discount;
} else if (totalPrice < minPurchase) {
  persentase = 0;
  payment = totalPrice;
}
// .toLocaleString("id-ID") cari artinya
console.log(`
    Output:
     Total Belanja : Rp.${totalPrice.toLocaleString("id-ID")}
     Diskon        : ${(persentase * 100).toLocaleString("id-ID")}%
     Potongan      : Rp.${discount.toLocaleString("id-ID")}
     Total Bayar   : Rp.${payment.toLocaleString("id-ID")}
    `);
