let userName = document.querySelector("#user");
let searchBtn = document.querySelector("#search");

let nameEl = document.querySelector("#name");
let bioEl = document.querySelector("#bio");
let followersEl = document.querySelector("#followers");
let avatar = document.querySelector("#avatar");


searchBtn.addEventListener("click", async function(){
    let username = userName.value;

    //VALIDATION
    if(username.trim() === ""){
        nameEl.innerText = "";
        bioEl.innerText = "Enter Username ❌";
        followersEl.innerText = "";
        avatar.src = "";
        return;
    }



    //UI LOADING STATE
    nameEl.innerText = "";
    bioEl.innerText = "Loading....";
    followersEl.innerText = "";
    avatar.src = "";

    try{

        //API CALL
        let url = `https://api.github.com/users/${username}`;

      // FETCH data from API

        let response = await fetch(url);

        // CHECK RESPONSE
        if(! response.ok) {
            throw new Error ("Network response failed");
        }

        // CONVERT RESPONSE TO DATA
        let data = await response.json();

        // HANDLE USER NOT FOUND
        if(data.message==="Not found") {
            nameEl.innerText = "";
            bioEl.innerText = data.message + "❌";
            followersEl.innerText = "";
            avatar.src = "";
    return;
        }

        // EXTRACT DATA (with fallback for null values)
        let bio = data.bio || "No bio available";
        let name = data.name || "No name available";
        let followers = data.followers ?? 0;

        // UPDATE UI WITH DATA
            nameEl.innerText = name;
            bioEl.innerText = bio;
            followersEl.innerText = "Followers" + followers;

            //SET PROFILE IMAGE
            avatar.src = data.avatar_url;



    }catch (error){
        nameEl.innerText = "";
        bioEl.innerText = "Something went Wrong !Please Try Again";
        followersEl.innerText = "";
        avatar.src = "";

        console.log(error);

    }


    
})