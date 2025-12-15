// Exercise #5: Concatenate the Alphabets
let companyName = "TechUp";

// Start coding here

let letters = [];

for (let letter in companyName){
    letters = `Number ${Number(letter) + 1} character is ${companyName[letter]}`;
    console.log(letters);
}