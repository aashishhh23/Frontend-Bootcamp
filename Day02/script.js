function greet() {
    console.log("Hello Developers");
}
greet();


//Parameters → variables inside function definition

// Arguments → actual values passed to function
function add(a,b,c) { //parameters (a,b,c)
    return a+b+c;
}
let result = add(10,30,20); // Arguments (10,20,30)
console.log(result);


//OBJECTS-> stores key-value pairs
let student = {
    name: "Aashish",
    age:21,
    college:"LNCT"
};

//ACCESS VALUES;
console.log(student.name);
console.log(student.age);
console.log(student.college);

// Problem 1
// Create a function:
// add(a,b)
// Return sum.
// Example:
// add(5,10) → 15

function addition(a,b) {
    return a+b;
}

//Problem 2
// Array:
// [10,20,30,40]
// Print all elements using for loop.

let arr=[10,20,30,40];
for(let i =0;i < arr.length; i++){
    console.log(arr[i]);
}

//Problem 3

// Create object:
// car
// Properties:
// brand
// model
// price
// Print brand.

let car = {
    brand: "BMW",
    model: "x5",
    price:"1000000",

}
console.log(car.brand);

//Problem 4 (Important)

// Find largest number in array

// Example:

// [5,9,2,7]
// Output
// 9

let nums= [5,9,2,7];

let max = nums[0]; //assume 1st no. larger and compare with others
for(let i =0; i < nums.length; i++){
    if(nums[i]> max) {
        max=nums[i];
    }

}
console.log(max);