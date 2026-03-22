let city = document.querySelector("#city");
let searchBtn = document.querySelector("#search");

let nameEl = document.querySelector("#name");
let tempEl = document.querySelector("#temp");

searchBtn.addEventListener("click", async function(){
    //1.  GET INPUT
    let cityName = city.value;

    //2.  VALIDATION
    if(cityName.trim() === ""){
        nameEl.innerText = "";
        tempEl.innerText = "Enter City ❌"
        return;
    }
    // UI Loading state
    nameEl.innerText = "";
    tempEl.innerText = "Loading...";

    try{

        // 4. API CALL

        let url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=58187df823dd7f7e931928409a8cf9d2`;

        // FETCH
let response = await fetch(url);

// CHECK RESPONSE
if(!response.ok) {
    throw new Error ("Network response failed");
}

//CONVERT JSON
let data = await response.json();

if(data.cod !== 200) {
    nameEl.innerText = "";
    tempEl.innerText = data.message + "❌";
    return;
}

// 5. UPDATE UI
let temp = data.main.temp;
let name = data.name;

    console.log(name);

    // convert kelvin -> celsius
    temp = temp- 273.15;

    // 6. UPDATE UI
    nameEl.innerText = name;
    tempEl.innerText = temp.toFixed(2) + "C";
}
        
// 7. ERROR HANDLING
 
    catch(error){
        nameEl.innerText = "";
        tempEl.innerText = "Something went wrong  ❌";
        console.log(error);


    }

});