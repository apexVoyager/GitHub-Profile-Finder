


async function fetchData(){
    const profileDiv = document.getElementById("profile");
    const errorMessage = document.getElementById("errorMessage");
try{
    const username = document.getElementById("username").value.trim();
const response = await fetch(`https://api.github.com/users/${username}`);


if(!response.ok){
    throw new Error("Couldn't Fetch Resource")
}

const data = await response.json();


const profilePic = document.getElementById("profilePic");
profilePic.src = data.avatar_url;


document.getElementById("name").textContent = data.login;
document.getElementById("bio").textContent = data.bio || "No bio available";
document.getElementById("followers").textContent = `Followers: ${data.followers}`;
document.getElementById("following").textContent = `Following: ${data.following}`;


const repoResponse = await fetch(`https://api.github.com/users/${username}/repos`);
const repoData = await repoResponse.json();


const reposList = document.getElementById("repos");
reposList.innerHTML="";

repoData.forEach(repo =>{
    const li = document.createElement("li");
    li.textContent = repo.name;
    reposList.append(li);
} );




errorMessage.textContent="";
profileDiv.style.display="block";
}
catch (error) {
console.error(error);
    profileDiv.style.display = "none";
    errorMessage.textContent = "No user found";
}
}
