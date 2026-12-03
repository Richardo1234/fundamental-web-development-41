// CONDITIONAL STATEMENT : untuk memberikan keputusan

// if
const nilai = 60;
if (nilai > 50) {
  console.log("lulus");
}
if (nilai > 40) console.log("lulus pas bat cuy");
// if else
/*
Syntax:
if(conditional){
block of code
}else{
block disini    
}
*/

// if else bersarang
/*
if(conditional){
block of code;
}else if(conditional){
block of code;
}else if(conditional){
block of code;
}
*/
const examScore = 80;
if (examScore > 90) {
  console.log("Grade: A");
} else if (examScore > 80) {
  console.log("Grade: B");
} else if (examScore > 70) {
  console.log("Grade: C");
} else {
  console.log("Grade: D");
}
// switch
const grade = "C";
switch (grade) {
  case "A":
    console.log("Excelent");
    break;
  case "B":
    console.log("Good");
    break;
  case "C":
    console.log("Average");
    break;
  default:
    console.log("Lowest");
}

