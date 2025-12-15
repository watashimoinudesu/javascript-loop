// Exercise #3: Find a Minimum Score
let scores = [100, 20, 3, 1000];
let minScore = Math.max(...scores);
console.log(minScore);
// Start coding here
for (let i = 0; i < scores.length; i++) {
    if (scores[i] < minScore ) {
        minScore = scores[i]
        console.log(minScore);        
    }
    
}
console.log(minScore);
