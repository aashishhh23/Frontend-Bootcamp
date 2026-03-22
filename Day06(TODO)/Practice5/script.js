let taskList =document.querySelector("#taskList");

let li = document.createElement("li");
li.innerText = "Apple";

let button = document.createElement("button");
button.innerText = "Delete";

li.appendChild(button);

taskList.appendChild(li);