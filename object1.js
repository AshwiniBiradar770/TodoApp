//Object Literals
const car1 = {
  name: "BMW",
  cost: 25.5,
  mileage: 3.4,

  start: () => {
    console.log("Starting");
  },
};

//contructor Literals
const car = new Object();
car.name = "BMW";
car.cost = 45.5;
car.milage = 100;

car.start = function () {
  console.log("Car is starting");
};
car.stop = function () {
  console.log("Car is stop");
};

console.log(car);
car.color = "Red";
console.log(car.color);

car.racing = function () {
  console.log("Car is ready to race");
};

car.racing();

//Factory Functions
function createCar(carName, carCost, carMileage) {
  return {
    name: carName,
    cost: carCost,
    milage: carMileage,

    start: function () {},
  };
}

const c1 = createCar("BMW", 45.4, 9.9);
console.log(c1.name);

const c2 = createCar("THAR", 12.5, 34);
console.log(c2.cost);
