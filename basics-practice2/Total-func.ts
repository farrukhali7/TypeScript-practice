function totalFunc(price:number,quantity:number):number {
   return price * quantity;
}
console.log(totalFunc(33,22));

// Create a list of users using interface:
interface User {
    id:number;
    name:string;
    email:string;
}
const user:User[] = [
    {id:1 , name:"kiki" , email: "kiki@gmail.com"},
    {id:2 , name: "johnny" , email : "johnnytiger@gmail.com"}
]
for (let index = 0; index < user.length; index++) {
    console.log(user); 
//   in the above console these both lines will be printed 2 times  "{ id: 1, name: 'kiki', email: 'kiki@gmail.com' }
//                                                                   { id: 2, name: 'johnny', email: 'johnnytiger@gmail.com' }"
    
    console.log(user[index]);
}


// “Create a function that takes a user object and returns formatted info.”

interface User1 {
    name: string;
    age:number;
    country: string;
}
const getUserInfo = (user:User1):string =>{
    return `User's name = ${user.name} , age = ${user.age} , country = ${user.country} `;
}
console.log(getUserInfo({name:"jugnu" , age:22 , country: "Srilanka"}));

