let cnt = document.querySelector("#cnt");
let increase = document.querySelector("#increase");
let decrease = document.querySelector("#decrease");
let reset = document.querySelector("#reset");

let count =0;
increase.addEventListener("click", function(){
    count ++;
    //cnt.innerText= count;
    updateUI();
    

    //Add style 
    //cnt.style.color = "green"
});


decrease.addEventListener("click", function(){
    count --;
    //cnt.innerText = count;
     updateUI();

//    cnt.style.color ="red";
});

reset.addEventListener("click", function(){
    count =0;
    //cnt.innerText = count;
     updateUI();

    //cnt.style.color = "black"
});

// MAKE A FUNCTION FOR STYLING
function updateUI() {
    cnt.innerText = count;

    if(count >0){
        cnt.style.color = "green";
    }
    else if(count <0){
        cnt.style.color ="red";
    }else{
        cnt.style.color= "black"
    }
}