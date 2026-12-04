// Developer: Kayla Hunter
// Function of JavaScipt - Day 3
/*
The normal way to define a function in JavaScript is by using the function keyword followed by the function name and parentheses ().

The code block inside the curly braces {} contains the statements that define the function's behavior. Parentheses () are used to enclose the arguments when calling a function. 

If a function does not require any arguments, you still need to include the parentheses when calling it. 

To call a function, you simply use the function name followed by parentheses (). If the function requires arguments, you pass them inside the parentheses.
*/
// Example  of Function (simple)

function greet(name) {          //argument (name = "string")
    console.log("Hello, " + name + "!");
}

greet("Kayla"); // Output: Hello, Kayla!

function currency(money) {
    console.log("$" + money + "USD");  // library for Symbol and USD abbre. are location js-function.js line 65 (function Currency(fetch))
}
currency(3.99); // Output: $3.99 USD

/*
Functions can take parameters and retun values.
parameters are inputs to the function, and return value is the output of the function.
*/

function add(a,b) {
    return a + b;   //when you use a retuen statement, you need to use console.log(*call funtion inside*)
}

// Mixed Data Types (Don't Mix)
function fullName(first, last) {
    return first + " " + last;
}

console.log(add(7, 8));

console.log(fullName("Buddy" , "Smith"));

/*

Arguments are the actual values passed to the function when it is called

*/
// Example:

function section(name) {
    console.log("Good Morning," + name "!");
}
section("Bravo");  // Output Goodmorning, Bravo!

/*  Difference between parameters and arguments are location in which its used

Paramters are used in the creation of the function itseslf i.e  Function person(name) {} //name being the parameter
*/
//example:
function person(name) {         //the "name" within the () is the parameter
    console.log("Good Morning," + name)
    //or 
    return "Good Morning," + name;
}
/*
Arguments are used when the function is being called and required the user to input a value for the parameter (see next line)
i.e console.log(person("John"));  & person(John);   //Which "John" would be the argument and used to plug into the parameter inside the
function
*/
//example:

console.log(person("Buddy"));   //the element is considered the word "Buddy" in both examples
// or
person("Buddy");
// Use just the function will call the function that has a console.log omsode of it, if you want to print it

//Using a function then adding it to another function without having to print itm (console.log us any matter for the first function)
// PEMDAS: 23 ** 2 + 16 - 2 = ?

function pemdas(a, b, c, d) {
    //Exponents
    function exp(a,b) {
        return a ** b;
    }
    function add(c) {
        return exp(a, b) + c;
    }
    function sub(d) {
        return add(c) - d;
    }
    console.log(sub(d));
    return sub(d);
    //console.log(sub(d));    // console.log will always print at any level within your code.
}

//pemdas(23, 2, 16, 2)

function check() {
    console.log(pemdas(23, 2, 16, 2));
}
check();

// function Excpression   Use of Opperators to perform equations
//Example:
const multiply = function(a, b) {
    return a * b;

}

console.log(multiply(2, 2)); //Output 4

//Arrow Functions

// a arrow function is shorter way to write a function expression

const divide = (b, d) => {
    return a / b;
}

/*

As quick comparison
const multiply = function (a,b) {....}

and 

const multiply = (a,b) => {....}  both store the function in a variable.