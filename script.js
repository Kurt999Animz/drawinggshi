const startScreen = document.getElementById("startScreen");
const startBtn = document.getElementById("startBtn");
const tv = document.querySelector(".tv");

const drawBtn = document.getElementById("drawBtn");
const eraseBtn = document.getElementById("eraseBtn");
const kamay = document.getElementById("hand");
const drawing = document.getElementById("drawing");

const buttons = document.querySelectorAll("button");
const click = new Audio("audios/click.mp3");
const enter = new Audio("audios/enter.mp3");

const bgMusic = new Audio("audios/Yuuzora A La Carte - Instrumental - Ritsu Tainaka.mp3");
bgMusic.loop = true;

eraseBtn.style.display = "none";

buttons.forEach(btn => {
    btn.addEventListener("mouseenter", () => {
        click.currentTime = 0;
        click.play();
    });
});

//mga random na drawings na pwedeng lumabas
const drawings = [
    "assets/mugers.png",
    "assets/yuiiii.png",
    "assets/yuichuu.png",
    "assets/yui.png",
    "assets/chibimarco.png",
];

//para di maulet yung drawing na lumabas

let lastIndex = -1; //para walang makuha sa array sa unang try

function makeTheDrawingRandom() {
    let index;
    do {
        index = Math.floor(Math.random() * drawings.length);
    } while (index === lastIndex);
    lastIndex = index;
    return drawings[index];
}

//sfx shii
function playSfx(mode) {
    if (mode === "guhit") {
        const n = Math.floor(Math.random() * 5) + 1;
        new Audio(`audios/marker${n}.mp3`).play();
    } else {
        const n = Math.floor(Math.random() * 8) + 1;
        new Audio(`audios/erase${n}.mp3`).play();
    }
}

//images ng hand
function animate(mode) {
    if (mode === "guhit") {
        drawing.src = makeTheDrawingRandom();
        drawing.style.opacity = .75;
        kamay.src = "assets/handmarker.png";
    } else {
        kamay.src = "assets/handeraser.png";
    }

    kamay.style.opacity = 1;


    let strokes = 10; 
    let stepY = 7;
    let currentY = 10;
    let revealStep = 100 / strokes;
    let revealed;

    if (mode === "bura") {
        revealed = 100;
    } else {
        revealed = 0;
    }


//for loop that makes the drawing/erasing the drawing
    for (let x = 1; x <= strokes; x++) {
        setTimeout(() => {
            if (x % 2 === 0) {
                kamay.style.left = "70%";
            } else {
                kamay.style.left = "40%";
            }

            //para bumababa yung kamay
            currentY += stepY;
            kamay.style.top = currentY + "%";

            //pampakita/pagbura ng drawing
            if (mode === "guhit") {
                revealed += revealStep;
                drawing.style.clipPath = `inset(0 0 ${100 - revealed}% 0)`;
            } else if (mode === "bura") {
                revealed -= revealStep;
                drawing.style.clipPath = `inset(${100 - revealed}% 0 0 0)`;
            }
            else {
                console.error("Invalid mode: ", mode);
                console.log("error, this shit is not a mode")
            }

            playSfx(mode);

            //if tapos na ang pag drawing
            if (x === strokes) {
                setTimeout(() => {
                    kamay.style.opacity = 0;
                    kamay.style.top = "5%";
                    kamay.style.left = "50%";

                    if (mode === "bura") {
                        drawing.style.opacity = 0;
                        drawing.style.clipPath = "inset(0 0 100% 0)";
                    }

                    if (mode === "guhit") {
                        eraseBtn.style.display = "block";
                    } else {
                        drawBtn.style.display = "block";
                    }

                }, 400);
            }

        }, x * 300);
    }
}

drawBtn.addEventListener("click", () => {
    drawBtn.style.display = "none";
    animate("guhit");
});

eraseBtn.addEventListener("click", () => {
    eraseBtn.style.display = "none";
    animate("bura");
});

startBtn.addEventListener("click", () => {
    startScreen.style.display = "none";
    tv.style.display = "flex";
    bgMusic.play();
    bgMusic.volume = 0.2;
});
