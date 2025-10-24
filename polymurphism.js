// Polymorphism allows objects of different classes to be treated
// as objects of a common parent class, while still behaving differently when
// methods are called.

class Animal {
  speak() {
    console.log("Animal makes a sound");
  }
}

class Dog extends Animal {
  speak() {
    console.log("Dog barks");
  }
}

class Cat extends Animal {
  speak() {
    console.log("Cat meows");
  }
}

let a1 = new Dog();
let a2 = new Cat();

a1.speak();  // Dog barks
a2.speak();  // Cat meows



// ===============================================================================================
// 🧩 1. Compile-time Polymorphism (Static)

class Calculator {
  add(a, b, c) {
    if (c !== undefined) {
      return a + b + c;
    } else {
      return a + b;
    }
  }
}

let calc = new Calculator();

console.log(calc.add(2, 3));      // 5
console.log(calc.add(2, 3, 4));   // 9

// ===========================================================================================================
// 🧩 2. Runtime Polymorphism (Dynamic)

class Animal {
  sound() {
    console.log("Some generic animal sound");
  }
}

class Dog extends Animal {
  sound() {
    console.log("Dog barks");
  }
}

class Cat extends Animal {
  sound() {
    console.log("Cat meows");
  }
}

let b1 = new Dog();
let b2 = new Cat();

b1.sound();  // Dog barks
b2.sound();  // Cat meows
