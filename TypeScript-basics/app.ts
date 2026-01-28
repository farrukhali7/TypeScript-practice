//printing a number
var a:number =20;
console.log(a);

// printing message
let message:string = "Hello TS"
console.log(message);

// basic types
// let name:string = "John";    //name cannot be used as a variable name as in typescript name is a built in property of global window object in browsers.
let userName: string = "john";
let isLoggedIn:boolean = true;
let age: number = 33;

console.log(userName,isLoggedIn,age);

//Arrays
let numberArrays: number[] = [1,2,3,4,5,6]
let  stringArrays: string[] = ["johnny","kim","walter"]
console.log(numberArrays);
console.log(stringArrays);

//functions 
function typescriptPractice(a:number,b:string):string {     //if function type is not included still it will run, this is more explicit
    console.log(b + " is " + a + " years old");
    return b + a;
}
typescriptPractice(23,"Ali")

//Arrow function
const multiply = (a:number,b:number):number => {
    console.log(a * b);
    return a * b;
    
}
multiply(23 , 40)

//object with types
const user: {name:string ; age:number} = {
    name: "John",
    age: 22
}

console.log(user);

//Interfaces for defining object structure=
interface User{
    name:string;
    age:number;
    isLoggedIn: boolean;
    email: string;
    isMarried?: boolean     // this means it is optional... you use this otherwise it will give you error, interfaces dont allow users to leave any property 
}

const user1:User = {
    age:22,
    name: "Smith",
    isLoggedIn: false,
    email: "smith12@gmail.com"      
}


console.log(user1);
// to access any properties of the user1 you can use:
console.log(user1.name);
console.log(user1.isMarried);   //it will give 'undefined' as it is not defined

// Union types:
let id: string | number
id = "A232" , 1221;
// id = 1221;

console.log(id);


//Type aliases:
type ID = number | string
function getUser(id:ID){
    console.log("ID = " + id);
}

getUser(12212);
getUser("jcjdc")




