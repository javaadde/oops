// Encapsulation is one of the fundamental concepts of 
// Object-Oriented Programming (OOP). Simply put, it is 
// the practice of hiding the internal details of an object
//  and restricting direct access to its data, while providing 
// controlled ways to access or modify that data.

// Key Points:

// Hiding Data: The internal state (variables) of an object is hidden from the outside world.

// Controlled Access: Access to the internal state is provided through methods (like getters and setters).

// Improves Security: Prevents unauthorized modification of data.

// Maintains Integrity: Ensures the object’s state is always valid.






class BankAccount {
  // Private property (using # for private fields in JS)
  #balance;

  constructor(initialBalance) {
    this.#balance = initialBalance;
  }

  // Getter to access balance safely
  getBalance() {
    return this.#balance;
  }

  // Method to modify balance safely
  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
    } else {
      console.log("Invalid deposit amount");
    }
  }
}

const account = new BankAccount(1000);
console.log(account.getBalance()); // 1000
account.deposit(500);
console.log(account.getBalance()); // 1500

// Trying to access private property directly
// console.log(account.#balance); // ❌ Error: Private field '#balance' must be declared in an enclosing class
