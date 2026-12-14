// number, string, boolean, undefined, null, bigint, symbol - Primitive
// object, array, functions, date object - non primitive (reference)

//number - number
let age = 18
console.log(age);
console.log(typeof (age));

//BigInt - bigint
let x = 1524524855555555555555574;
let y = BigInt("4785577545457878");
console.table([x, y]);
console.table([typeof (x), typeof (y)]);

//string - string
let name = "simrat"
console.log(name);
console.log(typeof (name));

// boolean - boolean
let validAge = true;
console.log(validAge);
console.log(typeof (validAge));

//undefined - undefined
let car;
console.log(car);
console.log(typeof (xyx));

//null - object
let jam = null;
console.log(jam);
console.log(typeof (jam));

//symbol
const id = Symbol('123');
console.log(id);

//object - object
const student = {
    name: "armaan",
    age: "5",
};
console.log(student);
console.log(typeof (student));
console.log(student["name"]);

//array - object
const fruits = ["apple", "kiwi", "guava"];
console.log(fruits);
console.log(fruits[0]);
console.log(typeof (fruits));

//date - object
const date = new Date("2025-12-25");
console.log(date);
console.log(typeof (date));

// function
const myFunction = function(){
    console.log("Datatype function");
}

myFunction();

