let h = document.querySelector("title");

console.log(h.innerText);

h.innerText = "World";

console.log(h.innerText) //output- Hello World


let btn = document.querySelector("button");

btn.onclick = function(){
   console.log("A");
}

btn.onclick = function(){
   console.log("B");
}

//output - B onclick can store only one function.

// So this happens:

// First assignment → A
// Second assignment → B (overwrites A)

// Final state:

// btn.onclick → function(){ console.log("B") }

// When button is clicked:

//B