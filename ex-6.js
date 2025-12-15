// Exercise #6: Reverse the String
let companyName = "TechUp Thailand";
let reversedCompanyName = "";

// Start coding here

console.log(reversedCompanyName);

for (let letter in companyName){
    reversedCompanyName = companyName[letter] + reversedCompanyName;
}

console.log(reversedCompanyName);