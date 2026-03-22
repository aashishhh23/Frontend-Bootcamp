let items = [1,2,4,5,6,7,8,89,9,11,12,13,14];

//4. STATE
let currentPage = 1;
let itemsPerPage =5;

let totalPages = Math.ceil(items.length/itemsPerPage);

//1. SELECT ELEMENTS


let container = document.querySelector("#container");
let prevBtn = document.querySelector("#prev");
let nextBtn = document.querySelector("#next");
let pageEl =document.querySelector("#page");
let btn = document.querySelector("#toggle");


// 5. DISPLAY FUNCTION
function displayItems(){

    //calculate range
    let start = (currentPage - 1) * itemsPerPage;
    let end = start + itemsPerPage;

    //slice data
    let paginatedItems = items.slice(start, end);

    //show items
    container.innerText = paginatedItems.join(" ");

    //show page number
    pageEl.innerText = `Page ${currentPage} of ${totalPages}`;

    // disbale buttons when needed
    prevBtn.disabled = (currentPage === 1);
    nextBtn.disabled =(currentPage === totalPages);
 
}

//2. PREV Button
prevBtn.addEventListener("click", function(){
    if(currentPage >1) {
        currentPage --;
        displayItems();
    }
});

//3. NEXT Button
nextBtn.addEventListener("click", function(){
    if(currentPage < totalPages){
        currentPage++;
        displayItems();
    }
});

btn.addEventListener("click", function(){
    if(localStorage.getItem("theme")=== "light") {
        //switch to dark
        document.body.style.backgroundColor = "black";

        //save theme
        localStorage.setItem("theme", "dark");

    }else{

        //switch to light
        document.body.style.backgroundColor ="white";

        //switch theme
        localStorage.setItem("theme", "light");
    }

})

// 6. SELECT THEME
    let savedTheme = localStorage.getItem("theme");

    if(savedTheme === "dark"){
        document.body.style.backgroundColor ="black";

    }else{
        document.body.style.backgroundColor ="white";
    }