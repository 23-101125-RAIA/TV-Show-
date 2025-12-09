document.getElementById("navlink1").innerHTML = "Home" ;
document.getElementById("navlink2").innerHTML = "Characters" ;
document.getElementById("navlink3").innerHTML = "Episodes" ;
document.getElementById("navlink4").innerHTML = "Merch" ;
document.getElementById("cta").innerHTML = "Join Us" ;
document.getElementById("footer-text").innerHTML = "© 2025 CupHead All rights reserved.";

document.getElementById("section7-redbox").innerHTML = "Main Protagonist";

document.getElementById("section7-text").innerHTML = `Deep in the heart of a hidden village where the skies always shimmer in blue, lives a tiny yet legendary little hero known as Bluppo Brightbeard, a cheerful blue creature who wears a cozy red hat that’s almost as big as his dreams. Bluppo didn’t become a hero because of strength or superpowers—he became one because of his extraordinary curiosity and the belief that every problem has a playful solution. With his puffy white beard, round friendly eyes, and squishy marshmallow-like body, Bluppo carries an irresistible charm that makes everyone around him smile first and ask questions later.He was once an ordinary helper in the village workshop, fixing broken toys, patching tiny socks, and inventing silly gadgets that constantly made more noise than progress.`

document.getElementById("section7-title").innerHTML = "Personality Traits";

document.getElementById("section7-traits1").innerHTML = "Brave";
document.getElementById("section7-traits2").innerHTML = "Reckless";
document.getElementById("section7-traits3").innerHTML = "Loyal";


document.getElementById("section7-title2").innerHTML = "Actor / Voice Name";

document.getElementById("section7-text2").innerHTML ="Tru Valentino (Original Voice Actor)";


document.getElementById("section8-title").innerHTML = "SKILLS / ABILITIES";

let skills = [
  { img:"img/a1.png", name:"Super Art Cannon", desc:"Powerful charged attack" },
  { img:"img/a2.png",   name:"Peashooter Blast", desc:"Basic rapid-fire attack" },
  { img:"img/a3.png", name:"Parry Slap",       desc:"Deflects to gain power" }
];


for(let i = 0; i < skills.length; i++){
  document.getElementById("section8-cards").innerHTML += `
     <div>
        <img src="${skills[i].img}" class="section8-img">
        <p class="section8-text">${skills[i].name}</p>
        <p class="section8-text1">${skills[i].desc}</p>
     </div>
  `;
}

