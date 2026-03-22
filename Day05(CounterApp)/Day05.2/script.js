let count = 0;

function increase(){
    count++;
}

increase();
increase();

console.log(count);

// OUTPUT -> 2 because Each function call increases the same variable.

                     // PROBLEM 2

let x = 10;

function test(){
    x = x + 5;
}

test();
test();

console.log(x); // Correct answer → 20


                     // PROBLEM 3

let a = 5;

function change(){
    let a = 10;
}

change();

console.log(a); // Output = 5  Because the a inside the function is a different variable (local scope).


                    // PROBLEM 4

let count2 = 0;

function update(){
    count2++;
    return count2;
}

console.log(update());
console.log(update());
console.log(update()); //1 2 3 Important concept: Functions can modify outer variables (closure over scope).

// //count++  → return first, then increase
// ++count  → increase first, then return


 //DOM EVENT  QUESTION

let btn = document.querySelector("button");

btn.addEventListener("click", function(){
    console.log("A");
});

btn.addEventListener("click", function(){
    console.log("B");
});

//addEventListener does not replace previous listeners.
// It adds another listener.

// So when the button is clicked:

// Execution order:

// Listener 1 → console.log("A")
// Listener 2 → console.log("B")

// Output:

// A
// B

// This is important because multiple components can listen to the same event.