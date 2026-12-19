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

// Step 2: Open envelope
envelope.addEventListener("click", function () {

    envelope.classList.add("open");

    setTimeout(function () {

        envelopeScreen.classList.add("hidden");
        letterScreen.classList.remove("hidden");

    }, 1000);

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

wishBtn.addEventListener("click", function () {

    const randomIndex = Math.floor(Math.random() * wishes.length);

    wishMessage.textContent = wishes[randomIndex];

});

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
        message: "Here's to more pointless conversations, endless teasing, laughing over the smallest things and making random memories together. May our chats never run out of topics! 😂♡!"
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
