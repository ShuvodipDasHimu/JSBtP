// favoriteFruits = ["grapefruit", "orange", "lemon"];
// favoriteFruits.push("tangerine");

// let lengthOfFavoriteFruits = favoriteFruits.push("lime")

// // console.log(favoriteFruits
// // 
// let arrOfShapes = ["circle", "triangle", "rectangle", "pentagon"];
// // arrOfShapes.splice(2,0,"square","trapezoid");

// arrOfShapes.splice(2,2,"square","trapezoid");
// // console.log(arrOfShapes);

// let arr5=[1,2,3];
// let arr6=[4,5,6];
// let arr7 = arr5.concat(arr6);
// let arr8 = arr7.concat(7,8,9)
// arr8.pop(); // removes the last element
// arr8.shift() // removes the first element
// arr8.splice(1,3)
// delete arr8[0];
// console.log(arr8);

arr8 = [2,6,7,8];
let findValue = arr8.find(function(e){return e === 6});
let findValue2 = arr8.find(e=>e===10);
// console.log(findValue, findValue2);

let findIndex = arr8.indexOf(6);
let findIndex2 = arr8.indexOf(10);
// console.log(findIndex, findIndex2);
let findIndex3 = arr8.indexOf(6, 2);
// console.log(findIndex3);

let animals = ["dog", "horse", "cat", "platypus", "dog"];
let lastDog = animals.lastIndexOf("dog");
// console.log(lastDog);

let names = ["James", "Alicia", "Fatiha", "Maria", "Bert"];
names.sort();
// console.log(names);

let ages = [18,72,33,56,40];
ages.sort();
// console.log(ages);

names.reverse();
console.log(names);