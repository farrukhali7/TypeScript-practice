//printing a number
var a = 20;
console.log(a);
// printing message
var message = "Hello TS";
console.log(message);
// basic types
// let name:string = "John";    //name cannot be used as a variable name as in typescript name is a built in property of global window object in browsers.
var userName = "john";
var isLoggedIn = true;
var age = 33;
console.log(userName, isLoggedIn, age);
//Arrays
var numberArrays = [1, 2, 3, 4, 5, 6];
var stringArrays = ["johnny", "kim", "walter"];
console.log(numberArrays);
console.log(stringArrays);
//functions 
function typescriptPractice(a, b) {
    console.log(b + " is " + a + " years old");
    return b + a;
}
typescriptPractice(23, "Ali");
//Arrow function
var multiply = function (a, b) {
    console.log(a * b);
    return a * b;
};
multiply(23, 40);
//object with types
var user = {
    name: "John",
    age: 22
};
console.log(user);
var user1 = {
    age: 22,
    name: "Smith",
    isLoggedIn: false,
    email: "smith12@gmail.com"
};
console.log(user1);
