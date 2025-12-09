
document.getElementById("section9-titlee").innerHTML = "Welcome Back!";
document.getElementById("section9-username-label").innerHTML = "Username";
document.getElementById("section9-password-label1").innerHTML = "Password";
document.getElementById("login-cta").innerHTML = "Login";


document.getElementById("section9-titlee").innerHTML = "Welcome Back!";
document.getElementById("section9-username-label").innerHTML = "Username";
document.getElementById("section9-password-label1").innerHTML = "Password";
document.getElementById("login-cta").innerHTML = "Login";
document.getElementById("l").innerHTML = "Loading...";

document.getElementById("b").innerHTML = "CupHead Show";
function login() {

  let username = document.getElementById("login-username").value;
  let password = document.getElementById("login-password").value;

 
  document.getElementById("login-username").style.border = "none";
  document.getElementById("login-password").style.border = "none";

  if (username == "raia" && password == "123") {

    window.location = "profile.html";

  } else {
document.getElementById("login-username").style.background = "var(--cta)";
document.getElementById("login-password").style.background = "var(--cta)";


  }
}
window.addEventListener("load", () => {
 
  setTimeout(() => {
    document.getElementById("preloader").style.display = "none"; 
    document.querySelector("main").style.display = "block"; 
  }, 3000);
});

