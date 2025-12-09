
let nav = [
  { text: "Home", link: "index.html" },
  { text: "Characters", link: "characters.html" },
  { text: "Episodes", link: "episodes.html" },
  { text: "Merch", link: "merch.html" }
];

document.getElementById("navlink1").textContent = nav[0].text;
document.getElementById("navlink1").href = nav[0].link;

document.getElementById("navlink2").textContent = nav[1].text;
document.getElementById("navlink2").href = nav[1].link;

document.getElementById("navlink3").textContent = nav[2].text;
document.getElementById("navlink3").href = nav[2].link;

document.getElementById("navlink4").textContent = nav[3].text;
document.getElementById("navlink4").href = nav[3].link;

document.getElementById("cta").innerHTML = "Log In";
document.getElementById("footer-text").innerHTML = "© 2025 CupHead All rights reserved.";

document.getElementById("section7-text4").innerHTML = "Raia Yakout";
document.getElementById("ctaa").innerHTML = "Edit";
document.getElementById("section7-text5").innerHTML = "Welcome to your personal profile! This is your central hub for managing all aspects of your account and experience. Here, you can update your personal information, set preferences, and customize your dashboard to match your unique style. Track your progress, achievements, and activity history in one organized space, so you never miss a milestone or a favorite moment. Stay connected with new updates, notifications, and recommendations tailored specifically for you. Your profile also allows you to explore and interact with content, join communities, and share your experiences with friends. Think of it as your digital identity within the platform—a space designed to grow with you, showcase your interests, and make your journey smoother, more engaging, and fully personalized.";

document.getElementById("section7-text6").innerHTML = `
  <b>Username:</b> Raia Mohammed<br><br><br><br>
  <b>Episodes Watched:</b> 15<br><br><br><br>
  <b>Favorite Character:</b> Cuphead<br><br><br><br>
  <b>Skills Most Used:</b> Super Art Cannon<br><br><br><br>
  <b>Total Time Spent Watching:</b> 12 hours<br><br><br><br>
  <b>Achievements Earned:</b> 5 badges<br><br><br><br>
  <b>Next Goal:</b> Watch all episodes of Season 1
`;

document.getElementById("t").innerHTML = "CupHead Show";
document.getElementById("login-title").innerHTML = "Welcome Back!";
document.getElementById("login-subtitle").innerHTML =
  "Enter your username and password to continue watching your favorite shows.";
document.getElementById("login-cta").innerHTML = "Login";


