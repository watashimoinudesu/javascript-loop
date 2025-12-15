// Exercise #3: Find a Minimum Score
let scores = [100, 20, 3, 1000];
let minScore;
// Start coding here

console.log(minScore);

minScore = scores[0];
console.log(minScore);

for (let score of scores){
    console.log(score);
    if (score < minScore){
        minScore = score;
    }
}

console.log(minScore);