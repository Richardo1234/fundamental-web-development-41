const Array1 = [
  { name: "Student 1", email: "student1@mail.com" },
  { name: "Student 2", email: "student2@mail.com" },
];
const Array2 = [
  { name: "Student 1", email: "student1@mail.com" },
  { name: "Student 3", email: "student3@mail.com" },
];

function mergeAndEraseDuplicate(arr_1, arr_2) {
  
    return [...arr_1, ...arr_2].filter((value,index) => 
    {
        return !includes
    });
}

console.log(mergeAndEraseDuplicate(Array1, Array2));
