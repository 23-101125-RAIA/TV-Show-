document.getElementById("navlink1").innerHTML = "Home" ;
document.getElementById("navlink2").innerHTML = "Characters" ;
document.getElementById("navlink3").innerHTML = "Episodes" ;
document.getElementById("navlink4").innerHTML = "Merch" ;
document.getElementById("cta").innerHTML = "Join Us" ;
document.getElementById("section1-text").innerHTML = "Step into the colorful, high-energy world of Cuphead, where classic 1930s cartoons come to life with hand-drawn animation" ;

document.getElementById("section2-div").innerHTML = "Don’t Deal With The Devil" ;
document.getElementById("section2-title").innerHTML = "GET IT <br> NOW ON:" ;
document.getElementById("section2-btn1").innerHTML = "Mugman" ;
document.getElementById("section2-btn2").innerHTML = "Inkwell Isle" ;
document.getElementById("section2-btn3").innerHTML = "Bosses" ;
document.getElementById("section2-btn4").innerHTML = "Magic Items" ;
document.getElementById("section2-btn5").innerHTML = "The Devil" ;

document.getElementById("section3-title").innerHTML = "CHARACTER CREW STARS" ;

let Section3Characters = [
  {
    name: "MUGMAN",
    img: "img/mug.png",
    className: "section3-text"
  },
  {
    name: "CUPHEAD",
    img: "img/cupp.png",
    className: "section3-text1"
  },
  {
    name: "CHALICE",
    img1: "img/cherlle.png",
    className: "section3-text2"
  }
];

let wrapper = document.getElementById("section3-wrapper");

Section3Characters.forEach(char => {
  let card = document.createElement("div");
  card.className = "section3-rec";


  let img = document.createElement("img");


  if (char.img) {
    img.src = char.img;
    img.className = "section3-charecter";
  } else if (char.img1) {
    img.src = char.img1;
    img.className = "section3-charecter1";
  }


  let title = document.createElement("p");
  title.className = char.className;
  title.textContent = char.name;

  card.appendChild(img);
  card.appendChild(title);

  wrapper.appendChild(card);
});

