class Animal {
  Pspeak() {
    console.log("Animal speaks");
  }
}

class Dog extends Animal {
    speak() {
    console.log("Dog barks");
  }
  
}

const dog = new Dog();
dog.Pspeak(); // Dog barks
