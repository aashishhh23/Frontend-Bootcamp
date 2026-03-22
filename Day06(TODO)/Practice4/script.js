let p = document.querySelector("msg");
let btn = document.querySelector("deleteBtn");

btn.addEventListener("click", function(){
   p.remove();
});

//Execution flow:

// select paragraph
// select button
// ↓
// button clicked
// ↓
// paragraph removed

// QUESTION

let div = document.createElement("div");

div.innerText = "Hello";

document.body.appendChild(div);

div.remove();

console.log(div.innerText);

//output - Hello 
//DOM removal removes element from page,
// not from JavaScript memory.