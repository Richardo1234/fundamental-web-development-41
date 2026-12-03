// variable fungsinya adalah untuk menyimpan data atau info

var programName = "JCWD";
console.log(programName);

// rules pembuatan variable
//1.nama variable gak boleh ambigu
var streetname = "Bung Karno";
//2.nama variable bisa ditulis dengan camal case , snake case(student_name) pake underscore, pascal case(setiap kata huruf pertama huruf besar)
var studentName;
var StudentName;
var student_name;

//student Score Modul01
//camalCase
var studentScoreModule01 = 100;
//PascalCase
var StudentScoreModule01 = 90;
//snake_case
var student_score_module01 = 70;
//3.ga boleh diawali angka dan spesial char (kecuali _ dan $)
// var Student;
// var @studentName;
// var !studentName;
var _student;
var $tudent;
//disarankan pake bahasa inggris

// BAGIAN SLIDE KEDUA

//NAMA VARIABEL VAR BOLEH DUPLIKAT
//VAR ISI VARIABEL BISA DIUBAH 
// LET ISI BISA DIUBAH
let programName1 = "JCWD";
let programName2 = "JCDM";
console.log(programName1);

//CONST hanya dideklarasikan sekali

//punya aturan scope
const footballName = "Timnas";

{

    const footballName = "Mayalsia";
    console.log(footballName);    
}