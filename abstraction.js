class Car {
  start() {
    console.log("Car started");
  }

  stop() {
    console.log("Car stopped");
  }
}

// We don't care how the car starts internally, just use it:
const myCar = new Car();
myCar.start();
myCar.stop();

// When you drive a car, you just use the steering, brake, and accelerator —
// you don’t need to know how the engine works internally.
// That’s abstraction — you only interact with what you need.