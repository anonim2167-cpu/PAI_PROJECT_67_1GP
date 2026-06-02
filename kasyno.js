const NomoneyA = new Audio("ojBratku.mp3");
const A67 = new Audio("67-kid.mp3");
A67.loop = true;

const symbols = [
    "$",
    "<",
    ">",
    "*",
    "7",
    "6",
    "_"
];

const wajcha = document.getElementById("spiner");
const cialo = document.getElementById("body");
const textD = document.getElementById("result");

let spinning = false;

function updatePoints() {
    document.getElementById("points").innerHTML =
        "Punkty: " + localStorage.getItem("kasynoPKT");
}

updatePoints();

function randomSymbol() {
    return symbols[Math.floor(Math.random() * symbols.length)];
}

wajcha.addEventListener("click", () => {

    if (spinning) return;
    spinning = true;

    let points = parseInt(localStorage.getItem("kasynoPKT"));

    if (points < 10) {
        document.getElementById("result").innerHTML =
            "Nie stać cię bratku!";
        NomoneyA.play();
        spinning = false;
        return;
    }

    points -= 10;
    localStorage.setItem("kasynoPKT", points);

    updatePoints();

    document.getElementById("slots").innerHTML = "? ? ?";
    textD.innerHTML = "Kryncenie...";

    setTimeout(() => {

        const roll1 = randomSymbol();
        const roll2 = randomSymbol();
        const roll3 = randomSymbol();

        document.getElementById("slots").innerHTML =
            `${roll1} ${roll2} ${roll3}`;

        let resultText = "";

        if (roll1 === "7" && roll2 === "7" && roll3 === "7") {

            resultText = "JACKPOT!";
            points += 500;

            cialo.style.backgroundImage = 'url("jackpot.gif")';

        } else if (roll1 === "6" && roll2 === "6" && roll3 === "6") {

            resultText = "666...";
            points += 200;

            cialo.style.backgroundImage = 'url("evil.gif")';

        } else if (roll1 === "_" && roll2 === "_" && roll3 === "_") {

            resultText = "Nope";

        } else if (
            roll1 === roll2 ||
            roll2 === roll3 ||
            roll1 === roll3
        ) {

            resultText = "Minipot";
            points += 20;

        } else if (
            (roll1 === "6" && roll2 === "7" && roll3 === "_") ||
            (roll2 === "6" && roll3 === "7" && roll1 === "_") ||
            (roll1 === "6" && roll3 === "7" && roll2 === "_")
        ) {

            resultText = "67!!!";
            cialo.style.backgroundImage = 'url("67K.gif")';
            A67.play();
            points += 67;

        } else {

            resultText = "Nope";
            points -= 20;
            A67.pause();
            cialo.style.backgroundImage = 'url("niema.xd")';
        }

        localStorage.setItem("kasynoPKT", points);

        updatePoints();

        textD.innerHTML = resultText;

        spinning = false;
        
        let freddy = document.getElementById("jump");  // troche skeri
        const freddyA = new Audio("scare.mp3");

        if(localStorage.getItem("kasynoPKT") <= 0 ){
            freddy.style.display = "block";
            freddyA.play();
            localStorage.clear(); //ups
        }else{
            freddy.style.display = "none";
            freddyA.pause();
        }
    }, 2000);
});

let rom = document.getElementById("Rom");

rom.addEventListener("click", function () {
    window.location.href = "../" + localStorage.getItem("nowaStrona");
});