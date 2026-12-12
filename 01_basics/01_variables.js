const stdId = "3115";
let stdMail = "abc@gmail.com";
var stdPass = "14521";

stdCity = "Noida";

// stdId = "3111";   const assignment
stdMail = "xyz@gmail.com";
stdPass = "12345";
stdCity = "Bangluru";


console.table([stdId, stdMail, stdPass, stdCity]);


//Notes

// 1. const : can't reassigned and redeclared --> must be initialized at declaration --> global scope

// const a = "10"
// const a = "20"  //no re-declaration
// a = 30;    //no re-assignment
// console.log(a);


// 2. let : no redeclaration, can be reassigned --> initialisation is optional --> block scope

// let b = 21;
// let b = 24 //no re-declaration
// b = 22;   //can be reassigned
// console.log(b);

// 3. var : can be reassigned and redeclaration --> initialisation is optional --> block scope

// var x = "30";
// var x = "10";  //redeclaration
// x = "50";   //reassigning
// console.log(x);



