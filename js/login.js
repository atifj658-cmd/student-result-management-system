if(localStorage.getItem("isLoggedIn")==="true"){
    window.location.href="index.html";
}

const USERNAME="admin";
const PASSWORD="1234";

function login(){
    let user=document.getElementById("username").value.trim();
    let pass=document.getElementById("password").value.trim();
    if(!user||!pass){
        alert("Please fill all fields");
        return;
    }
    if(user===USERNAME && pass===PASSWORD){
        localStorage.setItem("isLoggedIn","true");
        window.location.href="index.html";
    } else {
        alert("Invalid Credentials");
    }
}

document.addEventListener("keypress", function(e){
    if(e.key==="Enter"){
        login();
    }
});