// STEP 1 CODE
const person = {
  name: "Rhodes",

  // Traditional method
  greetTraditional: function() {
    return `Hello, my name is ${this.name}`;
  },

  // Arrow function method
  greetArrow: () => {
    return `Hello, my name is ${this.name}`;
  }
};

console.log("Step 1a:", person.greetTraditional());
//Result: greetTraditional returned: Step 1a: Hello, my name is Rhodes
console.log("Step 1b:", person.greetArrow());
//Result: greetArrow returned: Step 1b: Hello, my name is undefined
//Reason: This happened because the this isn't being bound to the 
// person object (it is binding to the lexical scope) 
// as the arrow function doesn't have its own 'this' binding.

// STEP 2 CODE
// Extracting the traditional method into a standalone variable
const standaloneGreet = person.greetTraditional;

try {
  console.log("Step 2:", standaloneGreet());
} catch (error) {
  console.log("Step 2 Error:", error.message);
}
//Result: Step 2: Hello, my name is undefined
//Reason: standaloneGreet might behave differently because
//  it isn't being bound to the instance of the person object.



// STEP 3 CODE
class Timer {
  constructor(name) {
    this.name = name;
  }

  // Traditional class method
  logTimeTraditional() {
    console.log(`Step 3 (${this.name}): Tick!`);
  }
}

const myTimer = new Timer("Main Timer");

// Invoking directly off the instance
myTimer.logTimeTraditional();
//Result: Step 3 (Main Timer): Tick!

// Passing the method as a callback to setTimeout
setTimeout(myTimer.logTimeTraditional, 100);
//Result: Step 3 (undefined): Tick!
//Reason: Could be that when inside the setTimeout
//  it detaches from the myTimer leaving the 'this' undefined.

// STEP 4 CODE
class FixedTimer {
  constructor(name) {
    this.name = name;
  }

  // Class field assigned to an arrow function
  logTimeArrow = () => {
    console.log(`Step 4 (${this.name}): Tick!`);
  };
}

const myFixedTimer = new FixedTimer("Fixed Timer");

// Passing the arrow method as a callback to setTimeout
setTimeout(myFixedTimer.logTimeArrow, 200);
//Result: Step 4 (Fixed Timer): Tick!
//Reason: This survived because the arrow function binds 
// 'this' to the scope of myFixedTimer and 'this' continued 
// to reference the myFixedTimer object.