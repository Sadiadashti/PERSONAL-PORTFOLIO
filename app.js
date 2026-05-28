const texts = [
  "Frontend Developer",
  "Creative Designer",
  "Full-Stack Developer",
  "Modern Portfolio Creator",
  "UI UX Designer"
];

let index = 0;

function changeText() {

  document.getElementById("text").innerHTML = texts[index];

  index++;

  if(index >= texts.length){
    index = 0;
  }

}

setInterval(changeText, 2000);


