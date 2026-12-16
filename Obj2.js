const car = {
  name: "BMW",
  cost: 45.5,
  "car clr": "BLACK",
};

car["no Of Tyres"] = 4;

//objects are flexible in js
car["money"] = car.cost;
console.log(car.money);

console.log(car["car clr"]); //compulsory property has in ""

console.log(car);

// delete car.name; //remove name
// console.log(car);

//1) WAY to check weather property is there or not
console.log(car.name); //BMW if not=undefined

//2) WAY
console.log("name" in car); //true

//3) WAY
console.log(car.hasOwnProperty("name")); //true
