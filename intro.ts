type porto = {
  name: string;
  npm: string;
};
let fullName = "Kak Defryan";
let isGraduated: boolean = true;
const score: number = 100;

let str: string | number = " ";

// function
function Greeting(user: string, address: string): string {
  return "Ardo";
}
function Hello(): number[] {
  return [1, 2, 3, 4];
}

function helo(): [number, string, boolean] {
  return [100, "1000", true];
}

function coba(): void {
  console.log(100, 1000, 10000);
}
// interfaces dan type
// interface
interface User {
  name: String;
  address: String;
  isMain: Boolean;
  username?: string;
}
const user: User = {
  name: "",
  address: "",
  isMain: false,
};

// belum bisa masuk
user.username = " ";
console.log(user);
//types
type Student = {
  fullName: string;
  isGraduated: boolean;
};
const student: Student = {
  fullName: "Richardo",
  isGraduated: true,
};
console.log(student);
