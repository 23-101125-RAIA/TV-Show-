
var nav = [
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

document.getElementById("cta").innerHTML = "Join Us";

document.getElementById("section1-text").innerHTML = "Step into the colorful, high-energy world of Cuphead, where classic 1930s cartoons come to life with hand-drawn animation";

document.getElementById("section2-div").innerHTML = "Don’t Deal With The Devil";
document.getElementById("section2-title").innerHTML = "GET IT <br> NOW ON:";
document.getElementById("section2-btn1").innerHTML = "Mugman";
document.getElementById("section2-btn2").innerHTML = "Inkwell Isle";
document.getElementById("section2-btn3").innerHTML = "Bosses";
document.getElementById("section2-btn4").innerHTML = "Magic Items";
document.getElementById("section2-btn5").innerHTML = "The Devil";

document.getElementById("section3-title").innerHTML = "CHARACTER CREW STARS";

let Section3Characters = [
  { name: "MUGMAN", img: "img/mug.png", className: "section3-text", id: "mugman" },
  { name: "CUPHEAD", img: "img/cupp.png", className: "section3-text1", id: "cuphead" },
  { name: "CHALICE", img1: "img/cherlle.png", className: "section3-text2", id: "chalice" }
];

let wrapper = document.getElementById("section3-wrapper");

for (let i = 0; i < Section3Characters.length; i++) {
  let char = Section3Characters[i];
  let imageSource = "";
  let imageClass = "";

  if (char.img) {
    imageSource = char.img;
    imageClass = "section3-charecter";
  }
  if (char.img1) {
    imageSource = char.img1;
    imageClass = "section3-charecter1";
  }

  wrapper.innerHTML += `
    <div class="section3-rec" id="section3-rec${i+1}">
        <img src="${imageSource}" class="${imageClass}" id="section3-img${i+1}">
        <p class="${char.className}" id="section3-text${i+1}">${char.name}</p>
    </div>
  `;
}

/* ⭐⭐⭐ HERE IS THE IMPORTANT PART ⭐⭐⭐ */
for (let i = 0; i < Section3Characters.length; i++) {
  document.getElementById(`section3-rec${i+1}`).onclick = function() {
    localStorage.setItem("character", Section3Characters[i].id);
    window.location.href = "character.html";
  }
}
/* ⭐⭐⭐ END ⭐⭐⭐ */

document.getElementById("section4-text").innerHTML = "This Year";
document.getElementById("section4-title").innerHTML = "TOP EPISODES !";

document.getElementById("section4-text1").innerHTML =
  "Relive the most exciting and memorable adventures from Cuphead’s world! These episodes are packed with daring stunts, hilarious moments.";

let Section4Cards = [
  { img: "img/c1.png", text: `<b>Episode:</b> 1<br><b>Title:</b> <i>Cuphead’s Big Gamble</i><br>Cuphead and Mugman make their first fateful bet with the Devil, setting off a whirlwind of magical challenges and quirky bosses.` },
  { img: "img/c2.png", text: `<b>Episode:</b> 3<br><b>Title:</b> <i>A Mugman Misadventure</i><br>Mugman finds himself in a tricky situation while Cuphead faces off against a mischievous forest boss — teamwork is put to the test!` },
  { img: "img/c3.png", text: `<b>Episode:</b> 5<br><b>Title:</b> <i>The Devil’s Casino</i><br>The brothers take on the Devil himself in a high-stakes showdown full of magic, music, and daring cartoon action.` }
];

for (let i = 0; i < Section4Cards.length; i++) {
  document.getElementById("section4-cards-container").innerHTML += 
  `
    <div class="section4-card section4-card${i+1}">
        <img src="${Section4Cards[i].img}" 
             class="section4-card-img">
        <p class="section4-card-text">
           ${Section4Cards[i].text}
        </p>
    </div>
  `;
}

document.getElementById("section5-title").innerHTML = "WHAT IS THIS TV SHOW?";
document.getElementById("section5-text").innerHTML = "Cuphead is an action-packed animated series inspired by classic 1930s cartoons. The show follows Cuphead and his brother Mugman as they travel across Inkwell Isle, facing off against mischievous bosses, magical challenges, and wild adventures at every turn. With hand-drawn animation, vibrant colors, and jazzy tunes, Cuphead combines humor, courage, and thrilling action in a timeless cartoon world that’s fun for viewers of all ages.";
document.getElementById("section5-btn").innerHTML = "Read More";

document.getElementById("cta1").innerHTML = "Join Now";
document.getElementById("section6-title").innerHTML = "Still Didn’t  Join Us?";
document.getElementById("section6-text").innerHTML = "Don’t miss out — jump in <br> before it’s too late!";
document.getElementById("footer-text").innerHTML = "© 2025 CupHead All rights reserved.";

let images = ['img/cuphead1.png', 'img/cuphead2.png','img/cuphead3.png'];
let imgElement = document.getElementById('section2-img');
let randomIndex = Math.floor(Math.random() * images.length);
imgElement.src = images[randomIndex];
