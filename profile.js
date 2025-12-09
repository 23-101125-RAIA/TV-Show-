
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

document.getElementById("cta").innerHTML = "Log Out";
document.getElementById("footer-text").innerHTML = "© 2025 CupHead All rights reserved.";

document.getElementById("section7-text4").innerHTML = "Raia Yakout";
document.getElementById("ctaa").innerHTML = "Edit";
document.getElementById("section7-text5").innerHTML = "Welcome to your personal profile! This is your central hub for managing all aspects of your account and experience. Here, you can update your personal information, set preferences, and customize your dashboard to match your unique style. Track your progress, achievements, and activity history in one organized space, so you never miss a milestone or a favorite moment. Stay connected with new updates, notifications, and recommendations tailored specifically for you. Your profile also allows you to explore and interact with content, join communities, and share your experiences with friends. Think of it as your digital identity within the platform—a space designed to grow with you, showcase your interests, and make your journey smoother, more engaging, and fully personalized.";

document.getElementById("username-label").innerHTML = "Username:";
document.getElementById("username-text").innerHTML = "Raia Mohammed";

document.getElementById("episodes-label").innerHTML = "Episodes Watched:";
document.getElementById("episodes-text").innerHTML = "15";

document.getElementById("character-label").innerHTML = "Favorite Character:";
document.getElementById("character-text").innerHTML = "Cuphead";

document.getElementById("skills-label").innerHTML = "Skills Most Used:";
document.getElementById("skills-text").innerHTML = "Super Art Cannon";

document.getElementById("time-label").innerHTML = "Total Time Spent Watching:";
document.getElementById("time-text").innerHTML = "12 hours";

document.getElementById("achievements-label").innerHTML = "Achievements Earned:";
document.getElementById("achievements-text").innerHTML = "5 badges";

document.getElementById("goal-label").innerHTML = "Next Goal:";
document.getElementById("goal-text").innerHTML = "Watch all episodes of Season 1";

window.addEventListener("load", () => {
 
  setTimeout(() => {
    document.getElementById("preloader").style.display = "none"; 
    document.querySelector("main").style.display = "block"; 
  }, 3000);
});
document.getElementById("l").innerHTML = "Loading...";
document.getElementById("k").innerHTML = "CupHead Show";




