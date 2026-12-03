function rectangleArea(length, width) {
  let result = length * width;
  return result;
}

function perimeterRectangle(length, width) {
  let result = 2 * length + 2 * width;
  return result;
}

function diameter(radius) {
  return radius * 2;
}

function areaCircle(radius) {
  let result = radius ** 2 * 3.14159;
  return result;
}

function circumference(radius) {
  return 3.14159 * radius * 2;
}

function angles(a, b) {
  let result = 180 - a - b;
  return result;
}

function convertDayToYear(days) {
  const daysNum = parseInt(days);
  // let year = daysNum/365;
  // let sisaYear = year % 365;
  // let month = daysNum/30;
  // let day = daysNum;
  let year = Math.floor(daysNum / 365);
  let remainingDays = daysNum % 365;
  let month = Math.floor(remainingDays / 30);
  let day = remainingDays % 30;

  return `${year} year, ${month} month, ${day} days`;
}

function diverenceBetweenDate(date1, date2) {
  let arrDate1 = date1.split("-");
  //[2022,01,20]

  let totalDaysDate1 =
    parseInt(arrDate1[0]) * 365 +
    parseInt(arrDate1[1]) * 30 +
    parseInt(arrDate1[2]);
  let arrDate2 = date2.split("-");
  let totalDaysDate2 =
    parseInt(arrDate2[0]) * 365 +
    parseInt(arrDate2[1]) * 30 +
    parseInt(arrDate2[2]);
  let selisih = totalDaysDate2 - totalDaysDate1;
  return selisih;
}
// console.log(convertDayToYear(365))

console.log(rectangleArea(5, 3));
console.log(perimeterRectangle(5, 3));
console.log(diameter(5));
console.log(areaCircle(5));
console.log(circumference(5));
console.log(angles(80, 65));
console.log(convertDayToYear(400));
console.log(diverenceBetweenDate("2022-01-20", "2022-01-22"));
