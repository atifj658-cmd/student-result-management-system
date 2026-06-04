// auth.js - centralized login/logout & check

function checkAccess(page){
    if(localStorage.getItem("isLoggedIn") === "true"){
        window.location.href = page;
    } else {
        window.location.href = "login.html";
    }
}

function handleAuth() {
    let btn = document.querySelector(".signin-btn");
    if (localStorage.getItem("isLoggedIn") === "true") {
        // Logout
        localStorage.removeItem("isLoggedIn");
        window.location.href = "login.html";
    } else {
        // Login
        window.location.href = "login.html";
    }
}

function updateAuthButton() {
    let btn = document.querySelector(".signin-btn");
    if (!btn) return;
    if (localStorage.getItem("isLoggedIn") === "true") {
        btn.textContent = "Logout";
        btn.onclick = handleAuth;
    } else {
        btn.textContent = "Login";
        btn.onclick = handleAuth;
    }
}

// Call on every page
updateAuthButton();