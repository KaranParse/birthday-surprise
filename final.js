// ==========================================
// 1. SELECT ELEMENTS
// ==========================================

const starsContainer = document.getElementById("stars-container");
const confettiContainer = document.getElementById("confetti-container");

const backToSurpriseBtn = document.getElementById("backToSurpriseBtn");

const typingMessage = document.getElementById("finalTypingMessage");


// ==========================================
// 2. CONFETTI COLORS
// ==========================================

const colors = [
    "#ff1493",
    "#ffd700",
    "#00ffff",
    "#ff69b4",
    "#ffffff",
    "#a855f7"
];


// ==========================================
// 3. CREATE CONFETTI
// ==========================================

function createConfetti() {

    for (let i = 0; i < 80; i++) {

        const piece = document.createElement("div");

        piece.classList.add("confetti");

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.left = Math.random() * 100 + "%";

        piece.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        piece.style.width =
            (5 + Math.random() * 8) + "px";

        piece.style.height =
            (5 + Math.random() * 12) + "px";

        confettiContainer.appendChild(piece);

        setTimeout(function () {
            piece.remove();
        }, 5000);

    }

}


// ==========================================
// 4. FLOATING STARS
// ==========================================

function createStar() {

    const star = document.createElement("span");

    star.classList.add("star");

    star.innerText = "✨";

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


// ==========================================
// 5. START ANIMATIONS
// ==========================================

createConfetti();

setInterval(createStar, 500);

setInterval(createConfetti, 4000);


// ==========================================
// 6. BACK BUTTON
// ==========================================

backToSurpriseBtn.addEventListener("click", function () {

    window.location.href = "index.html";

});

// ==========================================
// 7. TYPING MESSAGE ANIMATION
// ==========================================

const finalMessage = "May your life always be filled with happiness, endless smiles, beautiful memories and wonderful dreams!";

let messageIndex = 0;

function typeMessage() {

    typingMessage.textContent = "";

    messageIndex = 0;

    const typingTimer = setInterval(function () {

        typingMessage.textContent += finalMessage[messageIndex];

        messageIndex++;

        if (messageIndex >= finalMessage.length) {
            clearInterval(typingTimer);
        }

    }, 45);
}

// Start Typing Animation
typeMessage();