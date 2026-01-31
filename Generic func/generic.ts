//      Important Points:
// 1) Colon is used to declare the type of something like; "let age: number"
// 2) Equals is used to assign a value, example: "let age:number = 23"


// Q: Write a generic function wrapInArray that takes a value and returns it inside an array.

function wrapInArray<type>(value:type): type[] {        // you can pass any type you want like number and string 
    return [value];
}

console.log(wrapInArray<number>(5));
console.log(wrapInArray<string>("hey hey"));
console.log(wrapInArray("hey hey"));    //here it will consider 'any' as the type


// Array printing using generics:
function ArrayPrint<T>(value:T[]):void {
    value.forEach(elements => {
        console.log(elements);
    });
}
ArrayPrint<number>([1,2,3,4,5,6,7])
ArrayPrint([1,2,3,4,5,"ali","john"])    //one array can print both when type isnt defined


//Interfaces using generics:
interface user <T1> {
    age:number;
    name:string;
    description: T1;
}
let user1 : user <{isLoggedIn:boolean ; experience:number}> = {    // and in generic, object is created                //it means in the interface description is defined as T1 so you have to put both of these into description or else error is given
    age: 22,
    name: "kiki",
    description:{isLoggedIn: false , experience:5}      // both are written
}
console.log(user1);



// generics in classes
class animal<T2>{
    description: T2;
    constructor(description:T2){
        this.description = description;
        console.log(description);
    }
}

let dog = new animal<string>("tommy");
let cat = new animal<string>("tom");
let lion = new animal<number>(13);
let mouse = new animal(22);
