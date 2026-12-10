// CALLBACK
// indirect dan direct callback
// indirect callback
function sum(num1, num2, cb) {
  return cb(num1 + num2);
}

function output(result) {
  return result;
}
// direct callback
function sum(num1, num2, cb) {
  return cb(num1 + num2);
}

console.log(
  sum(5, 1, (result) => {
    return result;
  }),
);

// array.forEach((item,index)=>{})
// array.filter((item,index)=>{})
// array.map((item,index)=>{})