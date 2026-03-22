function debounce(fn, delay) {
   let timer; // store previous timer

   return function() {
      clearTimeout(timer); //cancel previous timer

      //runs function after delay
      timer = setTimeout(() => {
         fn();
      }, delay);
   };
}

let userName = document.querySelector("#user");
let nameEl = document.querySelector("#name");
let bioEl = document.querySelector("#bio");
let followersEl = document.querySelector("#followers");
let avatar = document.querySelector("#avatar");

//  MAIN FUNCTION (THIS IS WHAT I WAS ASKING YOU TO WRITE)
async function searchUser() {


   let username = userName.value;

   // validation
   if (username.trim() === "") {
      nameEl.innerText = "";
      bioEl.innerText = "Enter Username ❌";
      followersEl.innerText = "";
      avatar.src = "";
      return;
   }

   // loading
   nameEl.innerText = "";
   bioEl.innerText = "Loading... ⏳";
   followersEl.innerText = "";
   avatar.src = "";

   try {
      let url = `https://api.github.com/users/${username}`;

      let response = await fetch(url);

      if (!response.ok) {
         throw new Error("Network error");
      }

      let data = await response.json();

      if (data.message === "Not Found") {
         bioEl.innerText = "User not found ❌";
         return;
      }

      let name = data.name || "No name available";
      let bio = data.bio || "No bio available";
      let followers = data.followers ?? 0;

      nameEl.innerText = name;
      bioEl.innerText = bio;
      followersEl.innerText = "Followers: " + followers;
      avatar.src = data.avatar_url;

   } catch (error) {
      bioEl.innerText = "Something went wrong ❌";
   }
}

// 👇 APPLY DEBOUNCE
let debouncedSearch = debounce(searchUser, 500);

// 👇 TRIGGER ON TYPING
userName.addEventListener("input", debouncedSearch);