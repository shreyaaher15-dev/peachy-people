const welcomeScreen = document.getElementById("welcomeScreen");
const envelopeScreen = document.getElementById("envelopeScreen");
const letterScreen = document.getElementById("letterScreen");

const surpriseBtn = document.getElementById("surpriseBtn");
const envelope = document.getElementById("envelope");

// Step 1: Open surprise
surpriseBtn.addEventListener("click", function () {

    welcomeScreen.classList.add("hidden");
    envelopeScreen.classList.remove("hidden");

});


envelope.addEventListener("click", function () {

    if (envelope.classList.contains("open")) return;

    envelope.classList.add("open");

    setTimeout(function () {
        envelopeScreen.classList.add("hidden");
        letterScreen.classList.remove("hidden");
    }, 1600);

});

const wishScreen = document.getElementById("wishScreen");
const wishBtn = document.getElementById("wishBtn");
const wishMessage = document.getElementById("wishMessage");
const continueBtn = document.getElementById("continueBtn");

const wishes = [
    "May you discover opportunities that make you excited for the future! ♡",

    "Hope this year brings you success in all the little things you work towards.",

    "May your hard work turn into beautiful achievements. 🍑",

    "More adventures, more laughter and lots of happy memories!",

    "Hope you find new reasons to smile every single day. ✨",

    "May this year surprise you with wonderful possibilities!",

    "Here's to new beginnings, exciting experiences and good days ahead!"
];

// ===== PRESS AND HOLD WISH UNWRAPPER =====

let holdTimer;
let holdStart;
let animationFrame;
let isHolding = false;
let wishUnlocked = false;

const holdDuration = 600;

const wishProgress = document.querySelector(".wish-progress");

function updateProgress() {
    if (!isHolding) return;

    const elapsed = performance.now() - holdStart;
    const progress = Math.min(elapsed / holdDuration, 1);

    wishProgress.style.setProperty(
        "--progress",
        `${progress * 100}%`
    );

    if (progress >= 1) {
        unlockWish();
        return;
    }

    animationFrame = requestAnimationFrame(updateProgress);
}

function unlockWish() {
    isHolding = false;
    wishUnlocked = true;

    cancelAnimationFrame(animationFrame);
    clearTimeout(holdTimer);

    wishProgress.style.setProperty("--progress", "100%");

    const randomIndex = Math.floor(Math.random() * wishes.length);
    wishMessage.textContent = wishes[randomIndex];

    wishBtn.querySelector(".wish-btn-content").textContent =
        "unwrapped with love ♡";

    if ("vibrate" in navigator) {
        navigator.vibrate(20);
    }
}

function startHolding(event) {
    if (wishUnlocked || isHolding) return;

    if (event.pointerType === "mouse" && event.button !== 0) return;

    isHolding = true;
    holdStart = performance.now();

    wishBtn.classList.add("is-holding");

    animationFrame = requestAnimationFrame(updateProgress);
}

function stopHolding() {
    if (!isHolding || wishUnlocked) return;

    isHolding = false;

    cancelAnimationFrame(animationFrame);
    clearTimeout(holdTimer);

    wishProgress.style.setProperty("--progress", "0%");
    wishBtn.classList.remove("is-holding");
}

wishBtn.addEventListener("pointerdown", startHolding);
wishBtn.addEventListener("pointerup", stopHolding);
wishBtn.addEventListener("pointerleave", stopHolding);
wishBtn.addEventListener("pointercancel", stopHolding);

continueBtn.addEventListener("click", function () {

    letterScreen.classList.add("hidden");
    wishScreen.classList.remove("hidden");

});
// Final celebration screen

const finalBtn = document.getElementById("finalBtn");
const finalScreen = document.getElementById("finalScreen");
const celebrateBtn = document.getElementById("celebrateBtn");
const confettiContainer = document.getElementById("confettiContainer");

finalBtn.addEventListener("click", function () {

    wishScreen.classList.add("hidden");
    finalScreen.classList.remove("hidden");

});


// Confetti animation

celebrateBtn.addEventListener("click", function () {

    const colors = [
        "#f4a89a",
        "#f7d6a5",
        "#d9b6d9",
        "#f2c5cf",
        "#e8b18b"
    ];

    for (let i = 0; i < 100; i++) {

        const piece = document.createElement("div");

        piece.classList.add("confetti-piece");

        piece.style.left = Math.random() * 100 + "%";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDelay =
            Math.random() * 2 + "s";

        piece.style.animationDuration =
            (2 + Math.random() * 2) + "s";

        confettiContainer.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 5000);

    }

});
// Gallery navigation

const galleryBtn = document.getElementById("galleryBtn");
const galleryScreen = document.getElementById("galleryScreen");

galleryBtn.addEventListener("click", function () {

    finalScreen.classList.add("hidden");
    galleryScreen.classList.remove("hidden");
    startChatConversation();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
// Gift screen navigation

const giftPageBtn = document.getElementById("giftPageBtn");
const giftScreen = document.getElementById("giftScreen");

giftPageBtn.addEventListener("click", function() {

    galleryScreen.classList.add("hidden");
    giftScreen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// Gift box interactions

const giftBoxes = document.querySelectorAll(".gift-box");

const giftResult = document.getElementById("giftResult");
const giftResultIcon = document.getElementById("giftResultIcon");
const giftResultTitle = document.getElementById("giftResultTitle");
const giftResultMessage = document.getElementById("giftResultMessage");

const anotherGiftBtn = document.getElementById("anotherGiftBtn");

const gifts = [

    {
        icon: "🌷",
        title: "A little reminder!",
        message: "Life won't always go as planned, but never forget how capable you are! Keep believing in yourself, and remember there's always someone cheering for you. ♡"
    },

    {
        icon: "🍑",
        title: "A little happiness!",
        message: "Here's to more pointless conversations, endless teasing, laughing over the smallest things and making random memories together. May our chats never run out of topics! 😂♡"
    },

    {
        icon: "💌",
        title: "A little wish!",
        message: "I hope 2027 brings you happiness, success and everything you're working towards. Through all the ups and downs, may we keep motivating each other and celebrating every little win! ♡"
    }

];

giftBoxes.forEach(function(box) {

    box.addEventListener("click", function() {

        const index = Number(box.dataset.gift);
        const gift = gifts[index];

        giftResultIcon.textContent = gift.icon;
        giftResultTitle.textContent = gift.title;
        giftResultMessage.textContent = gift.message;

        giftResult.classList.remove("hidden");
        initializeScratchCard();

        giftBoxes.forEach(function(item) {
            item.style.pointerEvents = "none";
            item.style.opacity = "0.5";
        });

        box.style.opacity = "1";

        giftResult.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

});


// Reset gift selection

anotherGiftBtn.addEventListener("click", function() {

    giftResult.classList.add("hidden");

    giftBoxes.forEach(function(box) {
        box.style.pointerEvents = "auto";
        box.style.opacity = "1";
    });

});
// ===== PEACHY SCRATCH CARD =====

function initializeScratchCard() {

    const canvas = document.getElementById("scratchCanvas");
    const hint = document.querySelector(".scratch-hint");

    const ctx = canvas.getContext("2d");

const area = document.getElementById("scratchArea");

// Reset foil for every new gift
canvas.style.display = "block";
canvas.style.opacity = "1";

hint.style.display = "block";
hint.style.opacity = "1";

    const width = area.clientWidth;
    const height = area.clientHeight;

    const dpr = window.devicePixelRatio || 1;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Create soft peach foil
    const gradient = ctx.createLinearGradient(0, 0, width, height);

    gradient.addColorStop(0, "#f6d9cb");
    gradient.addColorStop(0.5, "#fbe8dc");
    gradient.addColorStop(1, "#edc9b9");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    let scratching = false;
    let revealed = false;

    function scratch(event) {

        if (!scratching || revealed) return;

        const rect = canvas.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        ctx.globalCompositeOperation = "destination-out";

        ctx.beginPath();
        ctx.arc(x, y, 20, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalCompositeOperation = "source-over";

        checkReveal();
    }

    function checkReveal() {

        const pixels = ctx.getImageData(
            0, 0, canvas.width, canvas.height
        ).data;

        let transparent = 0;
        let total = 0;

        for (let i = 3; i < pixels.length; i += 40) {

            total++;

            if (pixels[i] === 0) {
                transparent++;
            }

        }

        if (transparent / total > 0.45) {

            revealed = true;
            // Floating hearts and sparkles
["♡", "✨", "♡", "✧", "✨"].forEach((symbol, index) => {

    const decoration = document.createElement("span");

    decoration.textContent = symbol;
    decoration.classList.add("scratch-decoration");

    decoration.style.left = (15 + index * 17) + "%";
    decoration.style.animationDelay = (index * 0.15) + "s";

    area.appendChild(decoration);

    setTimeout(() => decoration.remove(), 2200);

});

            canvas.style.transition = "opacity 0.5s ease";
            canvas.style.opacity = "0";

            hint.style.opacity = "0";

            setTimeout(() => {
                canvas.style.display = "none";
                hint.style.display = "none";
            }, 500);

        }
    }

    canvas.addEventListener("pointerdown", function(event) {

        scratching = true;
        canvas.setPointerCapture(event.pointerId);

        scratch(event);

    });

    canvas.addEventListener("pointermove", scratch);

    canvas.addEventListener("pointerup", function() {
        scratching = false;
    });

    canvas.addEventListener("pointercancel", function() {
        scratching = false;
    });

}
// ===== PEACHY TYPING CONVERSATION =====

async function startChatConversation() {

    const messages = document.querySelectorAll(".chat-message");
    const chatBox = document.querySelector(".chat-box");

    // Reset messages
    messages.forEach(message => {
        message.classList.remove("chat-visible");
    });

    for (const message of messages) {

        // Create typing indicator
        const typing = document.createElement("div");

        typing.className = "chat-typing";

        if (message.classList.contains("you")) {
            typing.classList.add("you");
        }

        typing.innerHTML = `
            <span></span>
            <span></span>
            <span></span>
        `;

        chatBox.insertBefore(typing, message);

        // Show typing animation
        await new Promise(resolve => setTimeout(resolve, 900));

        // Remove typing and reveal message
        typing.remove();

        message.classList.add("chat-visible");

        await new Promise(resolve => setTimeout(resolve, 650));
    }
}