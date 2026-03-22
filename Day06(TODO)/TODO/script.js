// Write code that does this:

// Input → Hello
// Click Add
// Console → Hello

let taskList = document.querySelector("#taskList");
let input = document.querySelector("#taskInput");
let addBtn = document.querySelector("#addBtn");


addBtn.addEventListener("click", function (){
    console.log(input.value);


let li = document.createElement("li");
li.innerText = input.value;

    let deleteBtn = document.createElement("button"); //createElement() always needs an HTML tag name.
    deleteBtn.innerText = "Delete";

    deleteBtn.addEventListener("click", function(){
        li.remove();
    });

    li.appendChild(deleteBtn); //Put this button inside the li element


    taskList.appendChild(li);

  

    input.value = "";
});


//Now we will create the task element.

// Goal:
// Input → Learn JS
// Click Add
// ↓
// • Learn JS

