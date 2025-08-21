function sayHello(name) {
console.log("Hello, " + name + "! (from Function Declaration)");
}

// ii. Function Definition (Function Expression)
constsayGoodbye = function(name) {
console.log("Goodbye, " + name + "! (from Function Expression)");
};

// iii. Arrow Function
const greet = (name) => {
console.log("Hi, " + name + "! (from Arrow Function)");
};

// Calling all functions
sayHello("Alice");      // Calls function declaration
sayGoodbye("Bob");      // Calls function expression
greet("Charlie");       // Calls arrow function
