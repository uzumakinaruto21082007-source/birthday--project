const startBtn =
    document.getElementById("startBtn");

const welcomeScreen =
    document.getElementById("welcomeScreen");

const birthdayPage =
    document.getElementById("birthdayPage");

const music =
    document.getElementById("birthdayMusic");

const musicBtn =
    document.getElementById("musicBtn");

const slideImage =
    document.getElementById("slideImage");

const confettiContainer =
    document.getElementById("confettiContainer");



/* ================= PHOTOS ================= */

const photos = [

    "photos/abhi pic1.jpeg",

  

    "photos/abhi pic3.jpeg",

    "photos/abhi pic4.jpeg",
    "photos/abhi pic2.jpeg",

    

];

let currentPhoto = 0;



/* ================= START BUTTON ================= */

startBtn.addEventListener("click", function () {

    welcomeScreen.style.display = "none";

    birthdayPage.style.display = "flex";

    music.play();

    startSlideshow();

    createConfetti();

});



/* ================= SLIDESHOW ================= */

function startSlideshow() {

    setInterval(function () {

        slideImage.style.opacity = "0";

        slideImage.style.transform =
            "scale(1.05)";


        setTimeout(function () {

            currentPhoto++;

            if (
                currentPhoto >=
                photos.length
            ) {

                currentPhoto = 0;

            }

            slideImage.src =
                photos[currentPhoto];

            slideImage.style.opacity = "1";

            slideImage.style.transform =
                "scale(1)";

        }, 800);

    }, 3000);

}



/* ================= MUSIC ================= */

musicBtn.addEventListener(
    "click",
    function () {

        if (music.paused) {

            music.play();

            musicBtn.innerHTML =
                "🔊 Music";

        } else {

            music.pause();

            musicBtn.innerHTML =
                "🔇 Music";

        }

    }
);



/* ================= CONFETTI ================= */

function createConfetti() {

    for (let i = 0; i < 100; i++) {

        const confetti =
            document.createElement("div");

        confetti.classList.add(
            "confetti"
        );

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.animationDelay =
            Math.random() * 3 + "s";

        confetti.style.width =
            Math.random() * 8 + 5 + "px";

        confetti.style.height =
            Math.random() * 8 + 5 + "px";

        confettiContainer.appendChild(
            confetti
        );

    }

}