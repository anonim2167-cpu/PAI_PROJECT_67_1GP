let bodyB = document.getElementById("body");
let audio1 = new Audio("gurolen/audiopapkin-male-snoring-297875.mp3");
let pobudka = document.getElementById("sen");

document.addEventListener("click", () => {
  audio1.play();
  pobudka.style.visibility = "visible";
});

pobudka.addEventListener("click", () => {
    audio1.pause();
    bodyB.style.backgroundImage = "url('gurolen/sun1.gif')";
    audio1 = new Audio("gurolen/ranek.mp3");
    pobudka.style.display = "none";
    setTimeout(() => {
        window.location.href = "rom.html";
    }, 6700);
});