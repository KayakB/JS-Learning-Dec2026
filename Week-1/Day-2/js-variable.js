/* 
Developer: Kayla Hunter  
(Multi-line comment)
 */

// (Single-line comment)  Day-2 Variables

/* In JavaScript, variables are used to store data values. You can declare vaiables using the var, let, or const keywords. The var keyword is function-scoped and can be redeclared and updated. The let keyword is block-scoped and can be updated but not redeclared. The const keyword is also block-scoped but cannot be updated or redeclared.

**let** is used to declare variables that have a block scope. let  can be reassigned within its block scope. An example of this would be:
*/

let myVariable = 10;  // This is a changeable variable, that I can insert a different value as I code.
myVariable = 20; // This is allowed.

//Explain why?
//This is a changeable variable, that I can insert a different value as I code.

/*
const is used to declare variables that have a block scope and cannot be reassigned,
const is preferred when you want to create a variable that should not be reassigned.
const can be reassigned only if it is an object or array, but the regerence itself cannot be changed.

An example of this would be:
*/

const myArray = [1, 2, 3];  // An array has brackets *hint*
        // index: 0, 1, 2, ...
myArray.push(4); // This is allowed  //  .push allows yoy to inset a new value into the end of the array
myArray = [5, 6, 7]; // This will throw an error but why?

// using const in a basic variable

const HRPlatoon = 23;

// const HRPlatoon = 12; // This will always result in an error, due to conditions of const not alllowing to be reassigned(declared again)

// A const declares a variable the same way as let, but it doesn't allow you to reassign it to another variable

/*
var is used to declare variables that have a functioon scope or global scope if declared outside a function.
var is deprecated in modern JavaScript in favor of let and const.
the reason is that var can lead to unexpected behavior dut to its functional/global scope.
An example of this would be:
*/

var myVar = 30;
myVar = 20;  // This is allowed
currentYear = 2026;

//Variable declaration examples:

var name = "John";  // Global scope being  used
var name2 =["John", "Chris", "Mike", "Same", "Brandon", "Buddy"]; // 6 individual, index of 5 (0, 1, 2, 3, 4, 5)
let age = 35; // block scope is being used
const country = "USA"; // Block scopen with constant (const) Value

function Access () {
    Access = myVar - currentYear ;
    console.log(Access);
}
function nameVerify () {
    verification = name2(UserActivation.input) // user.input is only (0-5) use index as ID#..
    console.log(nameVerify);
}