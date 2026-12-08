
const openButton = document.getElementById("openButton");
const opening = document.getElementById("opening");
const mainInvitation = document.getElementById("mainInvitation");

const weddingAudio = document.getElementById("weddingAudio");
const musicToggle = document.getElementById("musicToggle");

let manuallyPaused = false;

// LOW BACKGROUND VOLUME
weddingAudio.volume = 0.15;


// UPDATE MUSIC BUTTON
function updateMusicButton() {

    musicToggle.textContent = weddingAudio.paused ? "▶" : "Ⅱ";

}


// TRY AUTOMATIC BACKGROUND MUSIC
window.addEventListener("load", function () {

    opening.classList.add("animate");

    weddingAudio.play().then(function () {

        updateMusicButton();

    }).catch(function () {

        // Browser may block automatic audio
        updateMusicButton();

    });

});


// PLAY / PAUSE BUTTON
musicToggle.addEventListener("click", function () {

    if (weddingAudio.paused) {

        manuallyPaused = false;

        weddingAudio.play().then(function () {

            updateMusicButton();

        }).catch(function (error) {

            console.log("Audio could not play:", error);

        });

    } else {

        manuallyPaused = true;

        weddingAudio.pause();

        updateMusicButton();

    }

});


// OPEN THE INVITATION
openButton.addEventListener("click", function () {

    opening.classList.add("hide");

    mainInvitation.classList.add("show");

    // Retry autoplay if it was blocked
    // Do not restart if the visitor manually paused it
    if (weddingAudio.paused && !manuallyPaused) {

        weddingAudio.play().then(function () {

            updateMusicButton();

        }).catch(function () {

            updateMusicButton();

        });

    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    startTextAnimation();

});


// SCROLL-BASED TEXT ANIMATION
function startTextAnimation() {

    const revealElements =
        document.querySelectorAll(".reveal-text");

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );

    revealElements.forEach(function (element) {

        observer.observe(element);

    });

}
