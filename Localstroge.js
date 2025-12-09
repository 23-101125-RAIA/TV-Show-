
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

document.getElementById("c").innerHTML = "CupHead Show";

if (localStorage.getItem("character")) {


  let data = JSON.parse(localStorage.getItem("character"));

  document.getElementById("section7-redbox").innerHTML = data.role;
  document.getElementById("section7-text").innerHTML = data.bio;

  document.getElementById("section7-title").innerHTML = "Personality Traits";
  document.getElementById("section7-traits1").innerHTML = data.traits[0];
  document.getElementById("section7-traits2").innerHTML = data.traits[1];
  document.getElementById("section7-traits3").innerHTML = data.traits[2];

  document.getElementById("section7-title2").innerHTML = "Actor / Voice Name";
  document.getElementById("section7-text2").innerHTML = data.actor;

  document.getElementById("section8-title").innerHTML = "SKILLS / ABILITIES";
  document.getElementById("section9-title").innerHTML = "You Still Didn't Join Us!";
  document.getElementById("section9-subtitle").innerHTML =
    "Step in now, or risk missing everything worth watching.<br>Be part of the chaos now, or watch the fun slip away!";

  document.getElementById("cta1").innerHTML = "Join Now";

  document.getElementById("section8-cards").innerHTML = "";
  for (let i = 0; i < data.skills.length; i++) {
    document.getElementById("section8-cards").innerHTML += `
      <div>
        <img src="${data.skills[i].img}" class="section8-img">
        <p class="section8-text">${data.skills[i].name}</p>
        <p class="section8-text1">${data.skills[i].desc}</p>
      </div>
    `;
  }


  document.querySelector(".section7-logo").src = data.heroImg;
  document.querySelector(".section7-charter").src = data.mainImg;
  document.querySelector(".section7-video").src = data.video;
  document.querySelector(".section9-ghost").src = data.ghost;
}
window.addEventListener("load", () => {
 
  setTimeout(() => {
    document.getElementById("preloader").style.display = "none"; 
    document.querySelector("main").style.display = "block"; 
  }, 3000);
});
document.getElementById("l").innerHTML = "Loading...";