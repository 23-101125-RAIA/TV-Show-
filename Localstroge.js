document.getElementById("navlink1").innerHTML = "Home";
document.getElementById("navlink2").innerHTML = "Characters";
document.getElementById("navlink3").innerHTML = "Episodes";
document.getElementById("navlink4").innerHTML = "Merch";
document.getElementById("cta").innerHTML = "Join Us";
document.getElementById("footer-text").innerHTML = "© 2025 CupHead All rights reserved.";


let characters = {
  cuphead: {
    role: "Main Protagonist",
    bio: `Cuphead is a fearless troublemaker who jumps into danger with a grin. His bold spirit often drags him into risky situations, but his bravery always keeps him standing strong. Cuphead loves adventure, battles, and proving he can win no matter what challenge comes his way.`,
    traits: ["Brave", "Reckless", "Loyal"],
    actor: "Tru Valentino (Original Voice Actor)",
    skills: [
      { img: "img/a1.png", name: "Super Art Cannon", desc: "Powerful charged blast" },
      { img: "img/a2.png", name: "Peashooter Blast", desc: "Rapid basic shot" },
      { img: "img/a3.png", name: "Parry Slap", desc: "Deflects to gain power" }
    ],
    heroImg: "img/hero.png",
    mainImg: "img/cup.png",
    video: "img/v1.mp4",
    ghost: "img/dieg.webp"
  },

  mugman: {
    role: "Supportive Brother",
    bio: `Hidden among hills of bouncing blueberry bushes sits Mugman Bubblebrew, a small, jittery blue inventor whose head is shaped like a teacup and whose mind is constantly steeping with new ideas. Mugman spends most of his days brewing wacky mixtures—from fizzy lemon-mint glows to exploding jelly puddles—that he swears are “perfectly safe” even when they pop, fizz, or burp louder than a thunderstorm. His workshop smells like sweet cinnamon steam, mixed with a suspicious hint of burnt chocolate, and its walls drip with glowing liquids that sometimes slide off shelves and chase him for a taste. Despite his chaotic creations, Mugman has transformed the village with accidental brilliance, inventing everything from self-cleaning cookie aprons to floatable pillows that bounce higher the more you laugh.`,
    traits: ["Careful", "Smart", "Loyal"],
    actor: "Frank Todaro (Original Voice Actor)",
    skills: [
      { img: "img/ar1.webp", name: "Parry Chalice Boost", desc: "Gains energy faster" },
      { img: "img/ar2.webp", name: "Rapid Spread Shot", desc: "Close-range bursts" },
      { img: "img/ar3.webp", name: "Mega Charge Beam", desc: "Long-range blast" }
    ],
    heroImg: "img/hero2.png",
    mainImg: "img/mugg.webp",
    video: "img/v2.mp4",
    ghost: "img/dieg2.webp"
  },

  chalice: {
    role: "Mystical Fighter",
    bio: `In a charming cottage made of polished seashell bricks lives Mrs. Chorley Twinkspark, the wisest and most graceful storyteller in the village, known for her shimmering silvery hair that sways like ocean waves and her calm voice that carries legends of old magic. She wears a long, calming cloak of ocean-teal fabric woven from enchanted moon-thread, and everywhere she walks, tiny glowing sparkles drift behind her like dust from forgotten dreams. Mrs. Chorley isn’t a warrior or an inventor; she’s the keeper of knowledge, the librarian of mysteries, and the charming historian who remembers every tale, spell, and treasured mistake that shaped the village. finds clever ways to win, even before the battle begins.`,
    traits: ["Agile", "Funny", "Genius"],
    actor: "Grey DeLisle (Original Voice Actor)",
    skills: [
      { img: "img/art1.webp", name: "Spirit Dash", desc: "Invincible dodging" },
      { img: "img/art2.webp", name: "Spectral Beam", desc: "Magic-powered blast" },
      { img: "img/art3.webp", name: "Ghost Parry", desc: "Enhanced parry strike" }
    ],
    heroImg: "img/hero3.png",
    mainImg: "img/cherlle.webp",
    video: "img/v3.mp4",
    ghost: "img/dieg1.webp"
  }
};


if (localStorage.getItem("character")) {
  let x = localStorage.getItem("character");

  document.getElementById("section7-redbox").innerHTML = characters[x].role;
  document.getElementById("section7-text").innerHTML = characters[x].bio;

  document.getElementById("section7-title").innerHTML = "Personality Traits";
  document.getElementById("section7-traits1").innerHTML = characters[x].traits[0];
  document.getElementById("section7-traits2").innerHTML = characters[x].traits[1];
  document.getElementById("section7-traits3").innerHTML = characters[x].traits[2];

  document.getElementById("section7-title2").innerHTML = "Actor / Voice Name";
  document.getElementById("section7-text2").innerHTML = characters[x].actor;

  document.getElementById("section8-title").innerHTML = "SKILLS / ABILITIES";
  document.getElementById("section9-title").innerHTML = "You Still Didn't Join Us!";
  document.getElementById("section9-subtitle").innerHTML =
    "Step in now, or risk missing everything worth watching.<br>Be part of the chaos now, or watch the fun slip away!";
  document.getElementById("cta1").innerHTML = "Join Now";

  document.getElementById("section8-cards").innerHTML = "";
  for (let i = 0; i < characters[x].skills.length; i++) {
    document.getElementById("section8-cards").innerHTML += `
      <div>
        <img src="${characters[x].skills[i].img}" class="section8-img">
        <p class="section8-text">${characters[x].skills[i].name}</p>
        <p class="section8-text1">${characters[x].skills[i].desc}</p>
      </div>
    `;
  }

  document.querySelector(".section7-logo").src = characters[x].heroImg;
  document.querySelector(".section7-charter").src = characters[x].mainImg;
  document.querySelector(".section7-video").src = characters[x].video;
  document.querySelector(".section9-ghost").src = characters[x].ghost;
}
