/* Developer: Kayla Hunter*/

//Scopes with JavaScript

//Types of scopes

//1. Global scope ** 
//Global scope refers to variables that are accessible from anywhere in the code.
//Example:

var globalVar = "I am global";
// beginning of a Block Function
function checkGlobalScope() {
    console.log(globalVar); // accessible here
}
//end of Block funtion
console.log(globalVar); // accessible here also (outside of the block function)

//2. Block Scope **
//Block scope refers to Variables that are accessible only within the block (enclosed by {}) where they are definined
//This is typically used with **let** and **const**
//Example
{
    let blockVar = "I am block scoped";
    console.log(blockVar); // Accessible here
}
console.log(blockVar); // Not accessible here, will throw an error in the output



//3. Function/Local Scope
// Function scope refers to variables that accessible only within the function or block where they are defined.
// Example

function checkLocalScope() {
    var localVar = "I am local";
    console.log(localVar); //accessible here
}
console.log(localVar); //not accessible here, will throw and error


┌───────────────────────────────────────────────────────────┐
│ GLOBAL SCOPE (Accessible everywhere)                      │   // This is Brigade
│   const globalVar = "Everyone can see me";                │
│                                                           │
│   ┌───────────────────────────────────────────────────┐   │
│   │ FUNCTION SCOPE (Accessible only inside function)  │   │        // This is Battalion
│   │   function myFunc() {                             │   │
│   │     var funcVar = "Only inside myFunc";           │   │
│   │                                                   │   │
│   │     ┌─────────────────────────────────────────┐   │   │
│   │     │ BLOCK SCOPE (Accessible only inside {}) │   │   │             // This is Company
│   │     │   if (true) {                           │   │   │
│   │     │     let blockVar = "Only inside if";    │   │   │                 // Platoons
│   │     │     const alsoBlock = "Me too";         │   │   │
│   │     │   }     (Local Scope)                   │   │   │                    // Squads
│   │     └─────────────────────────────────────────┘   │   │
│   │   }                                               │   │
│   └───────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────┘
