// Developer: Kayla Hunter
// Scenario: A developer is trying to print a value of num3, but the console displays an error
//Basic Troubleshooting

// Troubleshoot this code:

let num1 = 10;   // Battalion level or Global
let num2 = 20;

{
    let num3 = 30;   //Comapny level or Functiona/Local
    console.log(num1);
    console.log(num2);
}

console.log(num3);   // battalion doesn't recognize company policies

/* Questions:

Why does the console.log(num3) produce an error?
    Because the num3 is declared in a function and not accessible outside of the function
    It is (ReferenceError: num3 is not defined) undefined at battaltion level

Why can num1 and num2 be accessed inside the curly-brackets?
    Because they are global and accessible anywhere in the document
    The  variables are declared in the global scope, so they can be used at any level in the project, if you link the page it can be used on other pages as referenced
     
How would you correct the code so all three variables can be printed?
    move the (let num3 = 30) up to line 8
    */
