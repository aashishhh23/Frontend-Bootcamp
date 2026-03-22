//Normal fun
function add(a,b) {
    return a+b;
}

//arrow functions don't have their own "this"
//OR
//const add = (c,d) => c+d;
//Arrow function 
const add = (a,b) => {
    return a+b
}



          //CONCEPT 2

// MAP() VVI ->Used to transform arrays.
//React uses it to render lists of components
//ex ->products.map(...)
// users.map(...)
// posts.map(...)

let nums = [2,4,8];
let result = nums.map( n => n*2);
console.log(result) // 4,8,16

//   CONCEPT 3
//3️⃣ filter()
// Used to filter elements from array.

let nums2 = [1,2,3,4,5];
let  even = nums2.filter(n => n%2 ===0);
console.log(even) //[2,4]

// CONCEPT 4
//4️⃣ reduce()

// Used to combine array values into single value.

let nums3 = [2,4,6,8];
let sum = nums3.reduce((acc,n)=> acc+n,0);
console.log(sum) //20



//                   PRACTICE

//                   Problem 1

// Use arrow function to create:
// multiply(a,b)

const multiply = (a,b) => {
    return a*b;
}

//                 Problem 2
// Use map().
// Array:
// [1,2,3,4]
// Return:
// [2,4,6,8]

let nums4= [1,2,3,4] ;
let resultt = nums4.map(n => n*2);
console.log(resultt);


//                Problem 3

// Use filter().
// Array:
// [10,15,20,25,30]
// Return only numbers greater than 20.

let nums5= [10,15,20,25,30];
let largest = nums5.filter(n => n > 20);
console.log(largest);

//Problem 4

// Use reduce().
// Array:
// [5,10,15]
// Find sum of elements.

let nums6= [5,10,15];
let sum2= nums6.reduce((acc,n)=>acc+n ,0);
console.log(sum2)