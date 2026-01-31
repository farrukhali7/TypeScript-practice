//      Important Points:
// 1) Colon is used to declare the type of something like; "let age: number"
// 2) Equals is used to assign a value, example: "let age:number = 23"
// Q: Write a generic function wrapInArray that takes a value and returns it inside an array.
function wrapInArray(value) {
    return [value];
}
console.log(wrapInArray(5));
console.log(wrapInArray("hey hey"));
console.log(wrapInArray("hey hey")); //here it will consider 'any' as the type
