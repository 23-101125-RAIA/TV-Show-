
document.getElementById("section9-titlee").innerHTML = "Welcome Back!";
document.getElementById("section9-username-label").innerHTML = "Username";
document.getElementById("section9-password-label1").innerHTML = "Password";
document.getElementById("login-cta").innerHTML = "Login";


document.getElementById("section9-titlee").innerHTML = "Welcome Back!";
document.getElementById("section9-username-label").innerHTML = "Username";
document.getElementById("section9-password-label1").innerHTML = "Password";
document.getElementById("login-cta").innerHTML = "Login";
document.getElementById("l").innerHTML = "Loading...";


const loginBtn = document.getElementById("login-cta");
const usernameInput = document.getElementById("login-username");
const passwordInput = document.getElementById("login-password");


loginBtn.addEventListener("click", function(event) {
    event.preventDefault(); 
    
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

   
    usernameInput.classList.remove("input-error");
    passwordInput.classList.remove("input-error");

    if (username === "raia" && password === "123") {
     
        window.location.href = "profile.html"; 
    } else {
    
        usernameInput.classList.add("input-error");
        passwordInput.classList.add("input-error");
    }
});
window.addEventListener("load", () => {
 
  setTimeout(() => {
    document.getElementById("preloader").style.display = "none"; 
    document.querySelector("main").style.display = "block"; 
  }, 3000);
});

