// {
//     firstName: "Abdi";
//     age: 23;

// }

// [
//     "banana",
//     "apple",
// ]

// const nums = [1, 2, 3];
// const moreNums = [...nums, 4, 5];

// console.log(moreNums); // [1, 2, 3, 4, 5]


// let nums = [10,20,30]
// let copy = [...nums];
// console.log(nums);
// console.log(copy);

//object

// const user = { name: "Ali", age: 20 };
// const updatedUser = { ...user, city: "Djibouti" };

// console.log(updatedUser);
// // { name: "Ali", age: 20, city: "Djibouti" }

function multiply(x, y) {
    return x * y;
} 
let numbers = [3, 5];
let result = multiply (...numbers)
console.log(result);



