const div = document.getElementById("loading");

if (div) {
    let czas = Math.floor(Math.random() * 7) + 3;
    let nowaStrona = localStorage.getItem("nowaStrona");
    let kat = 0;
    let predkosc = Math.floor(Math.random() * 5) + 1;

    function obracaj() {
        kat += predkosc;
        div.style.transform = `rotate(${kat}deg)`;
        requestAnimationFrame(obracaj);
    }
    obracaj();

    setTimeout(() => {
        window.location.href = nowaStrona;
    }, czas * 1000);

} else {
    console.log("łeeeee");
}