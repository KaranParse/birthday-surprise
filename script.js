
/* ==========================================
   1. SELECT HTML ELEMENTS
========================================== */

const surpriseBtn = document.getElementById("surpriseBtn");
const backBtn = document.getElementById("backBtn");
const finalBtn = document.getElementById("finalBtn");

const birthdaySection = document.querySelector(".birthday-section");
const surpriseMessage = document.getElementById("surpriseMessage");

const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");

const heartsContainer = document.getElementById("hearts-container");
const confettiContainer = document.getElementById("confetti-container");
const starsContainer = document.getElementById("stars-container");

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const songName = document.getElementById("songName");

const countdownNumber = document.getElementById("countdownNumber");
const birthdayCountdown = document.getElementById("birthdayCountdown");
const birthdayReveal = document.getElementById("birthdayReveal");

const typingMessage = document.getElementById("typingMessage");

const gift = document.querySelector(".gift");
const cake = document.querySelector(".cake");


/* ==========================================
   2. BIRTHDAY PERSON NAME
========================================== */

const birthdayPerson = "Madhuri";

const nameElements = [
    document.getElementById("personName"),
    document.getElementById("birthdayName"),
    document.getElementById("surpriseName"),
    document.getElementById("letterName"),
    document.getElementById("revealName"),
    document.getElementById("finalName")
];

nameElements.forEach(function (element) {

    if (element) {
        element.textContent = birthdayPerson;
    }

});


/* ==========================================
   3. CONFETTI
========================================== */

const colors = [
    "#ff1493",
    "#ffd700",
    "#00ffff",
    "#ff69b4",
    "#ffffff",
    "#a855f7"
];

function createConfetti() {

    if (!confettiContainer) return;

    for (let i = 0; i < 100; i++) {

        const piece = document.createElement("div");

        piece.classList.add("confetti");

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.left = Math.random() * 100 + "%";

        piece.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        piece.style.width =
            (Math.random() * 8 + 5) + "px";

        piece.style.height =
            (Math.random() * 12 + 5) + "px";

        confettiContainer.appendChild(piece);

        setTimeout(function () {
            piece.remove();
        }, 5000);

    }

}


/* ==========================================
   4. FLOATING HEARTS
========================================== */

const heartEmojis = ["❤️", "💖", "💕", "💗", "💘"];

function createHeart() {

    if (!heartsContainer) return;

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.textContent =
        heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (15 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (3 + Math.random() * 4) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(function () {
        heart.remove();
    }, 7000);

}

setInterval(createHeart, 700);


/* ==========================================
   5. FLOATING STARS
========================================== */

// Static Stars

function createStaticStars() {

    if (!starsContainer) return;

    for (let i = 0; i < 40; i++) {

        const star = document.createElement("span");

        star.classList.add("star");
        star.textContent = "✦";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.animationDelay =
            Math.random() * 3 + "s";

        star.style.fontSize =
            (8 + Math.random() * 15) + "px";

        starsContainer.appendChild(star);

    }

}

createStaticStars();


// Floating Stars

function createFloatingStar() {

    if (!starsContainer) return;

    const star = document.createElement("div");

    star.classList.add("star");
    star.textContent = "✨";

    star.style.left = Math.random() * 100 + "%";

    star.style.fontSize =
        (10 + Math.random() * 20) + "px";

    star.style.animationDuration =
        (3 + Math.random() * 4) + "s";

    starsContainer.appendChild(star);

    setTimeout(function () {
        star.remove();
    }, 7000);

}

setInterval(createFloatingStar, 700);


/* ==========================================
   6. BIRTHDAY COUNTDOWN
========================================== */

let count = 10;
let countdownTimer = null;

function startBirthdayCountdown() {

    if (!countdownNumber || !birthdayCountdown || !birthdayReveal) {
        return;
    }

    clearInterval(countdownTimer);

    count = 10;

    countdownNumber.textContent = count;

    birthdayCountdown.style.display = "block";
    birthdayReveal.style.display = "none";

    countdownTimer = setInterval(function () {

        count--;

        countdownNumber.textContent = count;

        if (count <= 0) {

            clearInterval(countdownTimer);
            countdownTimer = null;

            birthdayCountdown.style.display = "none";
            birthdayReveal.style.display = "block";

            createConfetti();

            typeBirthdayMessage();

        }

    }, 1000);

}

startBirthdayCountdown();


/* ==========================================
   7. BIRTHDAY TYPING MESSAGE
========================================== */

const birthdayText =
    "Wishing you a beautiful day filled with happiness, laughter and wonderful memories! 💖";

let charIndex = 0;
let typingTimer = null;

function typeBirthdayMessage() {

    if (!typingMessage) return;

    clearTimeout(typingTimer);

    charIndex = 0;

    typingMessage.textContent = "";

    function type() {

        if (charIndex < birthdayText.length) {

            typingMessage.textContent +=
                birthdayText.charAt(charIndex);

            charIndex++;

            typingTimer = setTimeout(type, 50);

        }

    }

    type();

}


/* ==========================================
   8. OPEN SURPRISE
========================================== */

if (surpriseBtn) {

    surpriseBtn.addEventListener("click", function () {

        if (surpriseBtn.disabled) return;

        surpriseBtn.disabled = true;

        if (birthdaySection) {
            birthdaySection.classList.add("hide-birthday");
        }

        setTimeout(function () {

            if (birthdaySection) {
                birthdaySection.style.display = "none";
            }

            if (surpriseMessage) {

                surpriseMessage.style.display = "block";

                surpriseMessage.classList.add("show-surprise");

            }

            createConfetti();

        }, 700);

    });

}


/* ==========================================
   9. GO BACK
========================================== */

if (backBtn) {

    backBtn.addEventListener("click", function () {

        if (surpriseMessage) {

            surpriseMessage.style.display = "none";

            surpriseMessage.classList.remove("show-surprise");

        }

        if (birthdaySection) {

            birthdaySection.style.display = "flex";

            birthdaySection.classList.remove("hide-birthday");

        }

        if (surpriseBtn) {
            surpriseBtn.disabled = false;
        }

        startBirthdayCountdown();

    });

}


/* ==========================================
   10. ENVELOPE & LETTER
========================================== */

if (envelope && letter) {

    envelope.addEventListener("click", function () {

        if (envelope.classList.contains("open")) return;

        envelope.classList.add("open");

        setTimeout(function () {

            envelope.style.display = "none";

            letter.style.display = "block";

            letter.classList.add("show-letter");

        }, 800);

    });

}


/* ==========================================
   11. GIFT ANIMATION
========================================== */

if (gift) {

    gift.addEventListener("click", function () {

        gift.classList.remove("open");

        void gift.offsetWidth;

        gift.classList.add("open");

        gift.textContent = "🎉";

        createConfetti();

        setTimeout(function () {

            gift.textContent = "🎁";

            gift.classList.remove("open");

        }, 600);

    });

}


/* ==========================================
   12. CAKE ANIMATION
========================================== */

if (cake) {

    cake.addEventListener("click", function () {

        cake.classList.remove("cake-celebrate");

        void cake.offsetWidth;

        cake.classList.add("cake-celebrate");

        createConfetti();

        setTimeout(function () {

            cake.classList.remove("cake-celebrate");

        }, 700);

    });

}


/* ==========================================
   13. MUSIC PLAYLIST
========================================== */

let currentSong = 0;

const songs = [
    { name: "Bairan 💖",  file: "music/song1.mp3" },
    { name: "Barsaat 🎂", file: "music/song2.mp3" },
    { name: "Jogi ✨",    file: "music/song3.mp3" }
];

// Load Song

function loadSong(index) {

    if (!bgMusic || !songName) return;

    currentSong = index;

    bgMusic.src = songs[currentSong].file;

    songName.textContent = songs[currentSong].name;

    bgMusic.load();

}


// Play Music

function playMusic() {

    if (!bgMusic || !musicBtn) return;

    bgMusic.play()

        .then(function () {

            musicBtn.textContent = "⏸️ Pause";

        })

        .catch(function (error) {

            musicBtn.textContent = "▶️ Play";

            console.error("Music Error:", error);

        });

}


// Pause Music

function pauseMusic() {

    if (!bgMusic || !musicBtn) return;

    bgMusic.pause();

    musicBtn.textContent = "▶️ Play";

}


// Play / Pause Button

if (musicBtn && bgMusic) {

    musicBtn.addEventListener("click", function () {

        if (bgMusic.paused) {
            playMusic();
        } else {
            pauseMusic();
        }

    });

}


// Next Song

if (nextBtn) {

    nextBtn.addEventListener("click", function () {

        currentSong++;

        if (currentSong >= songs.length) {
            currentSong = 0;
        }

        loadSong(currentSong);

        playMusic();

    });

}


// Previous Song

if (prevBtn) {

    prevBtn.addEventListener("click", function () {

        currentSong--;

        if (currentSong < 0) {
            currentSong = songs.length - 1;
        }

        loadSong(currentSong);

        playMusic();

    });

}


// Automatically Play Next Song

if (bgMusic) {

    bgMusic.addEventListener("ended", function () {

        currentSong++;

        if (currentSong >= songs.length) {
            currentSong = 0;
        }

        loadSong(currentSong);

        playMusic();

    });


    // Music Error

    bgMusic.addEventListener("error", function () {

        console.error(
            "Song file not found or cannot be played:",
            bgMusic.src
        );

    });

}


// Load First Song

loadSong(0);


/* ==========================================
   14. FINAL SURPRISE - SAME PAGE
========================================== */

const finalPage = document.getElementById("finalPage");
const finalTypingMessage = document.getElementById("finalTypingMessage");
const backToSurpriseBtn = document.getElementById("backToSurpriseBtn");

const finalMessage =
    "May your life always be filled with happiness, endless smiles, beautiful memories and wonderful dreams!";

let finalTypingTimer = null;

function typeFinalMessage() {

    if (!finalTypingMessage) return;

    clearInterval(finalTypingTimer);

    finalTypingMessage.textContent = "";

    let i = 0;

    finalTypingTimer = setInterval(function () {

        finalTypingMessage.textContent += finalMessage[i];
        i++;

        if (i >= finalMessage.length) {
            clearInterval(finalTypingTimer);
        }

    }, 45);

}

// One Last Surprise button
if (finalBtn) {

    finalBtn.addEventListener("click", function () {

        surpriseMessage.style.display = "none";

        finalPage.classList.add("show-final");

        window.scrollTo(0, 0);

        createConfetti();

        typeFinalMessage();

    });

}

// Back to Surprise button
if (backToSurpriseBtn) {

    backToSurpriseBtn.addEventListener("click", function () {

        clearInterval(finalTypingTimer);

        finalPage.classList.remove("show-final");

        surpriseMessage.style.display = "block";

        window.scrollTo(0, 0);

    });

}