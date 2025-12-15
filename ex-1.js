// Exercise #1: Decrease the Student Scores
let scores = [89, 70, 60, 50, 100, 71];

// Start coding here
let lastItems = [];
for (let items of scores){
    console.log(items);
    items -= 10;
    console.log(items);
    lastItems.push(items)
}

console.log(lastItems);
