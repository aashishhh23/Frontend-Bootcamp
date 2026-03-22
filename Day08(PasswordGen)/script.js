// step1 :- Select elements -> DOM Selection
let password = document.querySelector("#password");
let generateBtn = document.querySelector("#generate");
let length = document.querySelector("#length");
let upperCase= document.querySelector("#uppercase");
let lowerCase = document.querySelector("#lowercase");
let number = document.querySelector("#numbers");
let symbol = document.querySelector("#symbols");

let copyBtn = document.querySelector("#copy");

copyBtn.addEventListener("click", function(){
   navigator.clipboard.writeText(password.value);
   alert("Copied!") // Copies text to user's clipboard
})




// WHEN USER CLICK
//GENERATE PASSWOrD
generateBtn.addEventListener("click", function(){

 let len = Number(length.value); // get length

    //Step 2 - Create Characters Sets
//if user selects uppercase → add letters

let characters = "";
if((upperCase).checked) {
    characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
}

if((lowerCase).checked) {
    characters += "abcdefghijklomnopqrstuvwxyz";
}

if((number).checked){
    characters +="1234567890";
}

if((symbol).checked) {
    characters +="!@#$%^&*()"
}

if(characters === ""){
    alert("Select at least only one option");
    return;
}


     let result = ""; // empty password

    for(let i =0; i < len ; i++){

        let index = Math.floor(Math.random() * characters.length);

        result += characters[index];

    }
    password.value = result;

 
    
});








