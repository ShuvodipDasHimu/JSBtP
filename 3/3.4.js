const myCar = {
  brand: "Batmobile",
  make: true,
  model: "Z",
  price: "1,20,0000",
  stock: 1,
  ai: "Jarvis",
  "ai-version": 8.0,
  "secret-key": "Scorpio"
}

let color = "Black"

myCar.color = color;
myCar["for-Sale"] = true;
console.log(myCar);
console.log(myCar.model);
console.log(myCar.make);
console.log(myCar["for-Sale"]);