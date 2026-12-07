//nomor 1
//a
function mathArr(arr) {
  let acc = 0;
  let highest1 = -Infinity;
  let lowest1 = Infinity;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > highest1) {
      highest1 = arr[i];
    }
  }

  for (let j = 0; j < arr.length; j++) {
    if (arr[j] < lowest1) {
      lowest1 = arr[j];
    }
  }

  for (k = 0; k < arr.length; k++) {
    acc += arr[k];
  }

  return {
    lowest: lowest1,
    highest: highest1,
    average: Number((acc / arr.length).toFixed(4)),
  };
}
console.log(mathArr([12, 5, 23, 18, 4, 45, 32]));

//nomor 2
//a
function concat(arr) {
  //   let sentence = arr.join(",");
  //   return sentence;
  arr[arr.length - 1] = `and ${arr[arr.length - 1]}`;
  let sentence = arr.join(",");
  return `"${sentence}"`;
}

console.log(concat(["apple", "banana", "cherry", "date"]));

//nomor 3
//a
//bubble sort
function findSmallestNumber(arr) {
  for (let i = 1; i <= arr.length; i++) {
    for (let j = 0; j < arr.length - i; j++) {
      if (arr[j] > arr[j + 1]) {
        let save = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = save;
      }
    }
  }
  return arr[1];
}

console.log(findSmallestNumber([5, 3, 1, 7, 2, 6]));

//nomor 4
//a
function sumTwoArr(arr1, arr2) {
  let result = [];
  for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
      if (i === j) {
        result.push(arr1[i] + arr2[j]);
      }
    }
  }
  return result;
}
console.log(sumTwoArr([1, 2, 3], [3, 2, 1]));

//number 5
//a and b
function insertNewNumber(arr, insertElement) {
  if (!arr.includes(insertElement)) {
    arr.push(insertElement);
    return arr;
  } else {
    return arr;
  }
}
console.log(insertNewNumber([1, 2, 3, 4], 4));
console.log(insertNewNumber([1, 2, 3, 4], 7));

//Exercise 2
// Nomor 1
//a
function sumNumOnly(arr) {
  let acc = 0;
  for (const item of arr) {
    if (typeof item === "number") {
      acc += item;
    }
  }
  return acc;
}

console.log(sumNumOnly(["3", 1, "string", null, false, undefined, 2]));

//nomor 2
//a
function conatinArrOnly(arr, maxSize) {
  return arr.slice(0, maxSize);
}
console.log(conatinArrOnly([5, 10, 24, 3, 6, 7, 8], 5));

//nomor 3
//a
function merge2arr(arr1, arr2) {
  return arr1.concat(arr2);
}
console.log(merge2arr([1, 2, 3], [4, 5, 6]));

//nomor 4
//a
function findDupNum(arr) {
  //   const save = new Set();
  const result = [];
  let index;
  const duplicates = [
    ...new Set(
      arr.filter((item, index) => {
        return arr.indexOf(item) !== index;
      }),
    ),
  ];
  return duplicates;
}

console.log(findDupNum([1, 2, 2, 2, 3, 3, 4, 5, 5]));

//nomor 5
//a
function findDiff2Arr(arr1, arr2) {
  const result = [...arr1, ...arr2].filter((item) => {
    return !arr1.includes(item) || !arr2.includes(item);
  });
  return result;
}

console.log(findDiff2Arr([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]));

//Exercise 3
//Nomor 1
//a

function findPrimitive(arr) {
  let result = [];
  for (const variableItem of arr) {
    if (
      typeof variableItem !== "object" &&
      typeof variableItem !== "function"
    ) {
      result.push(variableItem);
    }
  }
  return result;
}
console.log(
  findPrimitive([
    1,
    [],
    undefined,
    {},
    "string",
    {},
    [],
    null,
    function greet() {},
  ]),
);

//Nomor 2
//a

function sumOfDupValue(arr) {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr.filter((num) => num === arr[i]).length > 1) {
      total += arr[i];
    }
  }
  return total;
}
console.log(sumOfDupValue([10, 20, 40, 10, 50, 30, 10, 60, 10]));

//Nomor 3
//a

function gamesRock(choose) {
  const symbol = ["rock", "paper", "scissor"];
  let randomIndex = Math.floor(Math.random() * symbol.length);
  let symbolRandom = symbol[randomIndex];
  let status;
  if (choose === symbolRandom) {
    status = "Draw";
  } else {
    if (choose === "rock" && symbolRandom === "scissor") {
      status = "Win";
    } else if (choose === "scissor" && symbolRandom === "rock") {
      status = "Lose";
    }
    if (choose === "rock" && symbolRandom === "paper") {
      status = "Lose";
    } else if (choose === "paper" && symbolRandom === "rock") {
      status = "Win";
    }
    if (choose === "paper" && symbolRandom === "scissor") {
      status = "Lose";
    } else if (choose === "scissor" && symbolRandom === "paper") {
      status = "Win";
    }
  }
  return `
  OUTPUT:
  Me Choose : ${choose},
  Computer Choose : ${symbolRandom},
  Status : I am ${status} with Computer
  `;
}
console.log(gamesRock("scissor"));
