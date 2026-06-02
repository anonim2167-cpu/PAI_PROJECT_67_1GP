let rom = document.getElementById("Rom");
let clicker = document.getElementById("clicker");
let h = document.getElementById("1");
let bx2 = document.getElementById("x1.5B");
let cena1P = document.getElementById("cena1");
let cena1 = 10;
let bx3 = document.getElementById("x2B");
let cena2P = document.getElementById("cena2");
let cena2 = 30;
let input = document.getElementById("input")
let points = 0;
let pointsSee = "";
let multiply = 1;
let multiply2 = 1;
const inputA = document.getElementById("audioFile");
const audioNormal = new Audio("normalAudio.mp3");
const NomoneyA = new Audio("ojBratku.mp3");
const clickA = new Audio("");
let playSB = document.getElementById("playA");
let pauseSB = document.getElementById("pauseA");

let bestScore = Number(localStorage.getItem("bestScoreClicker")) || 0;
let BestScoreDocument = document.getElementById("Bestscore");

BestScoreDocument.innerHTML = bestScore;

audioNormal.loop = true;

clicker.addEventListener('contextmenu', function(e) {
  e.preventDefault();
}, false);

document.addEventListener("click", function startAudio() {
    audioNormal.play();
    document.removeEventListener("click", startAudio);
});

cena1P.innerHTML = cena1;
cena2P.innerHTML = cena2;

bx3.addEventListener("click", function(){
    if(points >= cena2){
        multiply = multiply*2;
        points = points - cena2;
        h.innerHTML=Math.floor(points);
        console.log("multiplying", multiply);
        cena2 = cena2 *2.7;
        cena2P.innerHTML = cena2;
    }else{
        NomoneyA.play();
        setTimeout(() => {
            alert("nie stać cię bratku!");
        }, 200);
    }
});

bx2.addEventListener("click", function(){
    if(points >= cena1){
        multiply = multiply*1.5;
        points = points - cena1;
        h.innerHTML=Math.floor(points);
        console.log("multiplying", multiply);
        cena1 = cena1 *2;
        cena1P.innerHTML = cena1;
    }else{
        NomoneyA.play();
        setTimeout(() => {
            alert("nie stać cię bratku!");
        }, 200);
    }
});

clicker.addEventListener("mousedown", function(){
    console.log("dzialaaaaaaaa");
    points = points + (1*multiply);

    if (points >= 1000000000){
        pointsSee = Math.floor(points / 1000000000) + "mld";
        h.innerHTML = pointsSee;
    }else if(points >= 1000000){
        pointsSee = Math.floor(points / 1000000) + "mln";
        h.innerHTML = pointsSee;
    }else if(points >= 1000){
        pointsSee = Math.floor(points / 1000) + " tys";
        h.innerHTML = pointsSee;
    }else{
        h.innerHTML=Math.floor(points);
    }

    clicker.style.transition = "1s";
    clicker.style.transform = "scale(0.8)";

    if (points > bestScore) {
        bestScore = Math.floor(points);
        localStorage.setItem("bestScoreClicker", bestScore);
        BestScoreDocument.innerHTML = bestScore;
    }
});

clicker.addEventListener("mouseup", function(){
     clicker.style.transform = "scale(1)";
});

input.addEventListener("change", function() {
  const file = input.files[0];

  const url = URL.createObjectURL(file);
  clicker.style.backgroundImage = `url(${url})`;
});

rom.addEventListener("click", function(){
    window.location.href = (localStorage.getItem("nowaStrona"));
});

inputA.addEventListener("change", () => {
  const file = inputA.files[0];
  
  const fileURL = URL.createObjectURL(file);
  const audio = new Audio(fileURL);
  audio.loop = true;

    if(inputA.value == ""){
    playSB.addEventListener("click", ()=>{
        audioNormal.play();
    });

    pauseSB.addEventListener("click", ()=>{
        audioNormal.pause();
    });
  }else{
    audioNormal.pause();
    playSB.addEventListener("click", ()=>{
        audio.play();
    });

    pauseSB.addEventListener("click", ()=>{
        audio.pause();
    });
  }
  console.log(inputA.value)
});

let range = document.getElementById("kulistosc");
console.log(range)

range.oninput = function() {
    console.log(this.value);
    clicker.style.transition = "0s"
    clicker.style.borderRadius = this.value + "%";
}

let wyplataB = document.getElementById("wyplata");

wyplataB.addEventListener("click", ()=>{
    const pay = points / 100;

    if(points == 0){
        NomoneyA.play();
        setTimeout(() => {
            alert("nie stać cię bratku!");
        }, 200);
    }else{
        const confirmWithdraw = confirm(`Czy chcesz wypłacić ${points} punktów? (${pay} żetonów)`);

      if (confirmWithdraw) {
          let savedPoints = localStorage.getItem("kasynoPKT");

          if (savedPoints === null) {
              savedPoints = 0;
          } else {
              savedPoints = parseInt(savedPoints);
          }

          const newTotal = savedPoints + pay;

          localStorage.setItem("kasynoPKT", newTotal);
          window.location.reload();
          return;
      } 
    }
});