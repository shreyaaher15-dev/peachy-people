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
        icon: "🍕",
        title: "Your next snack is on me!",
        message:
            "CONGRATULATIONS!! You've won one yummy treat from me! Ice cream, snacks or something delicious. We'll decide when we meet! ♡",
        reward: "FOOD TREAT PASS"
    },
    {
        icon: "🎀",
        title: "A little handmade gift from me!",
        message:
            "YOU WON!! 🎉💗 Something handmade with love is officially yours! A little something I'll create just for you. No spoilers, hehe! You'll get it when we meet! ♡",
        reward: "HANDMADE GIFT PASS"
    },
    {
        icon: "🎀",
        title: "A mystery surprise awaits!",
        message:
            "HEHEHE! Something small and sweet is waiting for you. No spoilers! You'll find out when we meet! ♡",
        reward: "MYSTERY SURPRISE PASS"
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
// ===== PEACHY CLAW MACHINE =====

const clawElement = document.getElementById("claw");
const clawCable = document.getElementById("clawCable");

const clawAssembly =
    document.getElementById("clawAssembly");
const clawLeftBtn = document.getElementById("clawLeft");
const clawRightBtn = document.getElementById("clawRight");
const clawDropBtn = document.getElementById("clawDrop");

const arcadeStatus = document.getElementById("arcadeStatus");
const arcadeReward = document.getElementById("arcadeReward");

const arcadeRewardIcon =
    document.getElementById("arcadeRewardIcon");

const arcadeRewardTitle =
    document.getElementById("arcadeRewardTitle");

const arcadeRewardMessage =
    document.getElementById("arcadeRewardMessage");

const carriedPrize =
    document.getElementById("carriedPrize");

const playAgainBtn =
    document.getElementById("playAgainBtn");

const prizeElements =
    [...document.querySelectorAll(".arcade-prize")];

const arcadePrizes = [
    {
        icon: "🧸",
        title: "A funny prediction!",
        message:
            "Warning! Your 2027 is going to be full of endless teasing, unnecessary conversations and laughing at absolutely nothing! 😂♡"
    },
    {
        icon: "🍑",
        title: "Your friendship challenge!",
        message:
            "Your 2027 challenge: Make one completely random plan together and actually follow through with it! No cancelling allowed! 😂🍑"
    },
    {
        icon: "💌",
        title: "A secret little note!",
        message:
            "No matter how busy life gets, I hope we never run out of random conversations, silly jokes and reasons to cheer each other on. ♡"
    },
    {
        icon: "🎀",
        title: "You've unlocked a silly dare!",
        message:
            "DARE TIME! 😂 Send me your funniest selfie or the most ridiculous message you can think of. No excuses! 🎀"
    },
    {
        icon: "⭐",
        title: "A bonus New Year wish!",
        message:
            "May 2027 surprise you with beautiful opportunities, unexpected happiness and countless little moments worth remembering! ✨♡"
    }
];

const clawGame = {
    x: 50,
    direction: 0,
    speed: 45,
    state: "idle",
    frame: null,
    lastTime: null
};

const wait = ms =>
    new Promise(resolve => setTimeout(resolve, ms));

function renderClaw() {
    clawElement.style.left = clawGame.x + "%";
}

function setClawDirection(direction) {
    if (clawGame.state !== "idle") return;

    clawGame.direction = direction;
}

function stopClaw() {
    clawGame.direction = 0;
}

function updateClaw(timestamp) {
    if (clawGame.lastTime === null) {
        clawGame.lastTime = timestamp;
    }

    const delta = Math.min(
        (timestamp - clawGame.lastTime) / 1000,
        0.05
    );

    clawGame.lastTime = timestamp;

    if (clawGame.state === "idle") {
        clawGame.x +=
            clawGame.direction * clawGame.speed * delta;

        clawGame.x = Math.max(
            8,
            Math.min(92, clawGame.x)
        );

        renderClaw();
    }

    clawGame.frame = requestAnimationFrame(updateClaw);
}

function animateClaw(keyframes, duration) {
    const animation = clawElement.animate(
        keyframes,
        {
            duration,
            easing: "ease-in-out",
            fill: "forwards"
        }
    );

    return animation.finished;
}
function animateClawVertical(distance, duration) {
    clawCable.getAnimations().forEach(animation => {
        animation.cancel();
});

    clawAssembly.getAnimations().forEach(animation => {
        animation.cancel();
});

    const cableAnimation = clawCable.animate(
        [
            { height: clawCable.offsetHeight + "px" },
            { height: (30 + distance) + "px" }
        ],
        {
            duration,
            easing: "ease-in-out",
            fill: "forwards"
        }
    );

    const clawAnimation = clawAssembly.animate(
        [
            {
                transform:
                    "translateX(-50%) translateY(0)"
            },
            {
                transform:
                    `translateX(-50%) translateY(${distance}px)`
            }
        ],
        {
            duration,
            easing: "ease-in-out",
            fill: "forwards"
        }
    );

    return Promise.all([
        cableAnimation.finished,
        clawAnimation.finished
    ]);
}

function findPrize() {
    const glass =
        document.getElementById("arcadeGlass");

    const glassRect = glass.getBoundingClientRect();

    const clawX =
        glassRect.left +
        (clawGame.x / 100) * glassRect.width;

    let closest = null;
    let distance = Infinity;

    prizeElements.forEach((element, index) => {
        if (element.hidden) return;

        const rect = element.getBoundingClientRect();

        const prizeX = rect.left + rect.width / 2;
        const difference = Math.abs(clawX - prizeX);

        if (difference < distance) {
            distance = difference;
            closest = index;
        }
    });

    return distance <= 22 ? closest : null;
}

function setControlsDisabled(disabled) {
    clawLeftBtn.disabled = disabled;
    clawRightBtn.disabled = disabled;
    clawDropBtn.disabled = disabled;
}

async function dropClaw() {
    if (clawGame.state !== "idle") return;

    clawGame.state = "dropping";
    stopClaw();
    setControlsDisabled(true);
    // Open the claw arms

    clawElement.classList.remove("closed");
    clawElement.classList.add("grabbing");

    arcadeStatus.textContent = "Dropping the claw... 👀";

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const duration = reducedMotion ? 1 : 700;

    const prizeIndex = findPrize();

    const glass = document.getElementById("arcadeGlass");

    const dropDistance = Math.max(
        80,
        glass.clientHeight - 135
    );

    await animateClawVertical(dropDistance, duration);

    clawGame.state = "grabbing";
    arcadeStatus.textContent = "Trying to grab... 🧸";
    // Close the claw around the prize

    clawElement.classList.remove("grabbing");
    clawElement.classList.add("closed");

    if (!reducedMotion) await wait(450);

    if (prizeIndex !== null) {
        carriedPrize.textContent =
            arcadePrizes[prizeIndex].icon;

        prizeElements[prizeIndex].hidden = true;
    }

    clawGame.state = "lifting";

await Promise.all([
    clawCable.animate(
        [
            { height: (30 + dropDistance) + "px" },
            { height: "30px" }
        ],
        {
            duration,
            easing: "ease-in-out",
            fill: "forwards"
        }
    ).finished,

    clawAssembly.animate(
        [
            {
                transform:
                    `translateX(-50%) translateY(${dropDistance}px)`
            },
            {
                transform:
                    "translateX(-50%) translateY(0)"
            }
        ],
        {
            duration,
            easing: "ease-in-out",
            fill: "forwards"
        }
    ).finished
]);

    if (prizeIndex === null) {
        arcadeStatus.textContent =
            "BROOO, so close! Try again! 😂";

        clawGame.state = "idle";
        setControlsDisabled(false);
        return;
    }

    clawGame.state = "delivering";
    arcadeStatus.textContent = "You caught something! 🎉";

    const startX = clawGame.x;
    const chuteX = 10;

    await animateClaw(
        [
            { left: startX + "%" },
            { left: chuteX + "%" }
        ],
        duration
    );

    clawGame.x = chuteX;
    clawElement.style.left = chuteX + "%";

    // Release the prize

    clawElement.classList.remove("closed");
    clawElement.classList.add("grabbing");

    carriedPrize.textContent = "";

    showArcadeReward(prizeIndex);

    clawGame.state = "won";
}

function showArcadeReward(index) {
    const prize = arcadePrizes[index];

    arcadeRewardIcon.textContent = prize.icon;
    arcadeRewardTitle.textContent = prize.title;
    arcadeRewardMessage.textContent = prize.message;

    arcadeReward.classList.remove("hidden");
}

function resetArcade() {
    clawGame.state = "idle";
    clawGame.x = 50;
    clawGame.direction = 0;

    clawElement.getAnimations().forEach(
        animation => animation.cancel()
    );

    clawElement.style.transform = "translateX(-50%)";
    clawElement.style.left = "50%";

    carriedPrize.textContent = "";

    prizeElements.forEach(element => {
        element.hidden = false;
    });

    arcadeReward.classList.add("hidden");

    arcadeStatus.textContent =
        "Ready for another little surprise? ♡";

    setControlsDisabled(false);
    clawElement.classList.remove("grabbing", "closed");
    clawCable.getAnimations().forEach(
    animation => animation.cancel()
);

clawAssembly.getAnimations().forEach(
    animation => animation.cancel()
);

clawCable.style.height = "30px";

clawAssembly.style.transform = "translateX(-50%)";
}

// Mobile and mouse controls

function bindMovement(button, direction) {
    button.addEventListener("pointerdown", event => {
        button.setPointerCapture(event.pointerId);
        setClawDirection(direction);
    });

    button.addEventListener("pointerup", stopClaw);
    button.addEventListener("pointercancel", stopClaw);
    button.addEventListener("lostpointercapture", stopClaw);
}

bindMovement(clawLeftBtn, -1);
bindMovement(clawRightBtn, 1);

clawDropBtn.addEventListener("click", dropClaw);

playAgainBtn.addEventListener("click", resetArcade);

// Keyboard controls

document.addEventListener("keydown", event => {
    if (
        galleryScreen.classList.contains("hidden") ||
        clawGame.state !== "idle"
    ) return;

    if (event.key === "ArrowLeft") {
        event.preventDefault();
        setClawDirection(-1);
    }

    if (event.key === "ArrowRight") {
        event.preventDefault();
        setClawDirection(1);
    }

    if (
        event.code === "Space" &&
        document.activeElement === document.body
    ) {
        event.preventDefault();
        dropClaw();
    }
});

document.addEventListener("keyup", event => {
    if (
        event.key === "ArrowLeft" ||
        event.key === "ArrowRight"
    ) {
        stopClaw();
    }
});

window.addEventListener("blur", stopClaw);

clawGame.frame = requestAnimationFrame(updateClaw);
// ===== MAGICAL FIREFLY WISH JAR =====

const fireflyJar = document.getElementById("fireflyJar");

const jarCork = document.getElementById("jarCork");

const fireflyButtons =
    document.querySelectorAll(".firefly");

const fireflyHint =
    document.getElementById("fireflyHint");

const fireflyInstruction =
    document.getElementById("fireflyInstruction");

const fireflyWishResult =
    document.getElementById("fireflyWishResult");

let jarOpened = false;
let fireflyWishUnlocked = false;

// Open the jar

jarCork.addEventListener("click", function () {

    if (jarOpened) return;

    jarOpened = true;

    fireflyJar.classList.add("open");

    fireflyHint.textContent =
        "now tap one glowing light to catch your wish ✨";

    fireflyInstruction.textContent =
        "one little light is waiting just for you ♡";

});

// Catch one firefly

fireflyButtons.forEach(function (firefly) {

    firefly.addEventListener("click", function () {

        if (!jarOpened || fireflyWishUnlocked) return;

        fireflyWishUnlocked = true;

        firefly.classList.add("selected");

        fireflyJar.classList.add("wish-found");

        fireflyButtons.forEach(button => {
            button.disabled = true;
        });

        fireflyHint.textContent =
            "your little wish has arrived ♡";

        // Select one of the existing seven wishes

        const randomIndex =
            Math.floor(Math.random() * wishes.length);

        wishMessage.textContent = wishes[randomIndex];

        // Reveal the wish

        setTimeout(function () {

            fireflyWishResult.classList.remove("hidden");

            finalBtn.classList.remove("hidden");

        }, 650);

    });

});