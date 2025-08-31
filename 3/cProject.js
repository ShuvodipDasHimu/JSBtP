// Manipulating an array

const theList = ['Laurence', 'Svekis', true, 35, null, undefined, {test:'one', score: 55}, ['one', 'two']];

theList.pop();
theList.pop();
theList.pop();
theList.pop();
theList.pop();
theList.pop();
theList.shift();
theList.unshift("FIRST")
theList.push("MIDDLE", "hello world", "LAST")

// console.log(theList);



// Company product catalog

const storeItems = []

const itemOne =
    {
    name: "ASUS ROG Phone",
    model: "Phoenix",
    cost: 80000,
    quantity: 4
  }
const itemTwo = 
 {
    name: "Redmi",
    model: "World Champions 2022",
    cost: 90000,
    quantity: 4
  }

const itemThree = {
  name: "iPhone",
  model: "iPhone Version 18",
  cost: 100000,
  quantity: 4
}

storeItems.push(itemOne);
storeItems.push(itemTwo);
storeItems.push(itemThree);

// console.log(storeItems);
// console.log(storeItems[2].quantity);

const newArr = [0,1,2,4];
newArr[4] = 8;
newArr[0] = 1;
// console.log(newArr.length);

const myArr1 = [1,3,5,6,8,9,15];
// console.log(myArr1.indexOf(0));
// console.log(myArr1.indexOf(3));

const myArr = [1,3,5,6,8,9,15];
myArr.splice(1,1,4);
// console.log(myArr);

const myArr2 = [];
myArr2[10] = 'test';
// console.log(myArr2);
// console.log(myArr2[10]);

const myArr3 = [3,6,8,9,3,55,553,434];
myArr3.sort();
myArr3.length=0;
console.log(myArr3[0]);