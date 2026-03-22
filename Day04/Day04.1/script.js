

//Now JS can control that element
let heading = document.querySelector("h1");

//Changing text
heading.innerText = "Welcome Aashish"

//Changing Style
heading.style.color = "pink";

//Click Event
heading.addEventListener("click",function() {
    console.log("Heading clicked");
})

// Button Clicked 
let btn = document.querySelector("#btn") ;

btn.addEventListener("click", function(){
    console.log("Button Clicked")
})


