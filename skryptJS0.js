const piosenkaJasna = new Audio("lightModeS.mp3");
const piosenkaCiemna = new Audio("darkmodeS.mp3");

const przycisk = document.getElementById("swicherLight");
const tloStrony = document.getElementById("bodyB");
const SettingsB = document.getElementById("settingsButton");
const SettingsDIV = document.getElementById("settings");
const ClearSettings = document.getElementById("clear");

ClearSettings.addEventListener("click", ()=>{
    localStorage.clear();
    window.open('', '_self', '');
    window.close();
});

document.body.style.overflow = "hidden";

const starterDIV = document.getElementById("starter");
const TextD = document.getElementById("text");
const SkipB = document.getElementById("skip");

if (localStorage.getItem("START") === null) {
    localStorage.setItem("START", "1");
}

function zastosujTryb(Tryb) {

    if (Tryb === "1") {
        piosenkaCiemna.pause();
        piosenkaCiemna.currentTime = 0;

        piosenkaJasna.play();

        tloStrony.style.backgroundImage = "url('trawa.jpg')";
        przycisk.style.backgroundImage = "url('sun.png')";

    } else {
        piosenkaJasna.pause();
        piosenkaJasna.currentTime = 0;

        piosenkaCiemna.play();

        tloStrony.style.backgroundImage = "url('trawa2.jpg')";
        przycisk.style.backgroundImage = "url('moon.png')";
    }
}

let aktualnyStan = localStorage.getItem("MODE");

if (aktualnyStan === null) {

    localStorage.setItem("MODE", "1");
    aktualnyStan = "1";
}

zastosujTryb(aktualnyStan);

setInterval(() => {

    let stan = localStorage.getItem("MODE");

    if (stan === "1") {

        stan = "0";

    } else {

        stan = "1";
    }

    localStorage.setItem("MODE", stan);

    zastosujTryb(stan);

}, 15000);

let wlaczone = 1;

SettingsB.addEventListener("click", () => {

    if (wlaczone == 1) {

        SettingsDIV.style.display = "block";
        wlaczone = 0;

    } else {

        SettingsDIV.style.display = "none";
        wlaczone = 1;
    }
});

let starter = localStorage.getItem("START");
const element = document.getElementById("text");
const sound = new Audio("gadajlo.mp3")

if (starter === "1") {

    starterDIV.style.display = "block";

    let audioUnlocked = false;

        document.addEventListener("click", () => {
            if (!audioUnlocked) {
                sound.play();
                sound.pause();
                sound.currentTime = 0;

                audioUnlocked = true;

                startNapisy();
            }
        });

        function pisz(text, opoznienieStartu, szybkosc = 50) {

            setTimeout(() => {

                element.innerHTML = "";

                let index = 0;

            function litera() {

                if (index < text.length) {
                    element.innerHTML += text[index];

                    if (text[index] !== " ") {
                        sound.play();
                    }

                    index++;
                    setTimeout(litera, szybkosc);
                }
            }
            litera();
        }, opoznienieStartu);
        return
    }

    function startNapisy() {

        pisz(
            "Cześć! To jest projekt na PAI, nie za wiele tu się dzieje.",
            0,
            40
        );

        pisz(
            "Poruszasz się postacią klawiszami WASD lub strzałkami.",
            7000,
            50
        );

        pisz(
            "Miłej gierki!",
            12000,
            80
        );
        return
    }

} else {
    starterDIV.style.display = "none";
    document.addEventListener("click", function () {
        let stan = localStorage.getItem("MODE");
        zastosujTryb(stan);
    });
}

SkipB.addEventListener("click", () => {
    let starter = localStorage.getItem("START");

    if (starter === "1") {
        starter = "0";
        starterDIV.style.display = "none";
        sound.pause();
    } else {
        starter = "1";
        starterDIV.style.display = "block";
        sound.pause();
    }

    localStorage.setItem("START", starter);

    let stan = localStorage.getItem("MODE");
    zastosujTryb(stan);
});

let timerD = document.getElementById("timer");

setInterval(() => {
    let d = new Date();
    let h = d.getHours();
    let m = d.getMinutes();
    let s = d.getSeconds();

    if(h < 10){
        h = "0" + h;
    }
    if(m < 10){
        m = "0" + m;
    }
    if(s < 10){
        s = "0" + s;
    }
    timerD.innerHTML = `${h}:${m}:${s}`;
}, 200);
const SaveSett = document.getElementById("SaveSettings");

SaveSett.addEventListener("click", ()=>{
    const PlayerName = document.getElementById("playerName").value;
    
    if(PlayerName == ""){
        localStorage.setItem("Name", "BezImienny");
    }else{
        localStorage.setItem("Name", PlayerName);
    }
    alert(`Zapisano z sukcesem, playerName: ${localStorage.getItem("Name")}`)
});

if(localStorage.getItem("kasynoPKT") == 0){
    localStorage.setItem("kasynoPKT", 100);
}