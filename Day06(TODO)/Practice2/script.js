// Practice 2 — Add List Item

// HTML:

// <ul id="list"></ul>

// Using JavaScript add:

// Apple

// as a list item.

// Expected result:

// <ul>
//    <li>Apple</li>
// </ul>

let taskList = document.querySelector("#list");
let li = document.createElement("li");
li.innerText = "Apple";
taskList.appendChild(li);

// Execution flow:

// select ul
// ↓
// create li
// ↓
// add text
// ↓
// append li to ul

// Result in browser:

// • Apple