let input= document.querySelector("#taskInput")
let taskList = document.querySelector("#taskList");
let addBtn = document.querySelector("#addBtn")

addBtn.addEventListener("click", function(){
    //console.log(input.value);
    if(input.value === "") return;

    let li = document.createElement("li");
    li.innerText=input.value;

        
    input.addEventListener("keypress", function(e){
        if(e.key === "Enter"){
            addBtn.click();
        }
       });

    //toggle completed
    li.addEventListener("click", function(){
        li.classList.toggle("completed");
    });

    


    let deleteBtn = document.createElement("button");
    deleteBtn.innerText= "Delete";
   

    deleteBtn.addEventListener("click", function(event){
        event.stopPropagation();
       li.remove();

  
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);

     input.value ="";

     


});



