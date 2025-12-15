// Exercise #4: Displaying Restaurant Name
let restaurants = ["KFC", "MOMO PARADISE", "Nabezo"];
let newRestaurants = [];
// Start coding here
for (let i = 0; i < restaurants.length; i++) {
    console.log(restaurants);
    let newdesign = `Restaurant Name: ${restaurants[i]}`;
    newRestaurants.push(newdesign)
}
console.log(newRestaurants);
