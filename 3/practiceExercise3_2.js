let shoppingList = [];
shoppingList.push("Milk", "Bread", "Apples");
// console.log(shoppingList);
shoppingList.splice(1,1, "Bananas", "Eggs");
// shoppingList.pop()
// console.log(shoppingList.sort());
// console.log(shoppingList.indexOf("Milk"));
shoppingList.splice(1,0,"Carrots","Lettuce");
// console.log(shoppingList);
let newShoppingList = ["Juice", "Pop"];

let finalShoppingList = shoppingList.concat(newShoppingList);
console.log(finalShoppingList);

console.log(finalShoppingList.lastIndexOf("Pop"));;