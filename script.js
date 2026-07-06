const myCarousel = document.querySelector("#carouselExampleFade");
const carousel = new bootstrap.Carousel(myCarousel, {
    interval: 3000,
});

const cakeScene = document.getElementById("cakeScene");
const cakeBtn = document.getElementById("cakeBtn");
const audio = document.getElementById("hbdAudio");
audio.volume = 0.2;

// Unmute and play on first user interaction
function unmuteAudio() {
    audio.muted = false;
    audio.play().catch((err) => console.log("Audio playback:", err));
    document.removeEventListener("click", unmuteAudio);
    document.removeEventListener("touchstart", unmuteAudio);
}

document.addEventListener("click", unmuteAudio);
document.addEventListener("touchstart", unmuteAudio);

// Floating balloons
const balloonEmojis = ["🎈", "🎈", "🎈"];
const colors = ["#ff6fa5", "#b892ff", "#ffd66b", "#7fd8c4"];
function spawnBalloon() {
    const b = document.createElement("div");
    b.classList.add("balloon");
    b.textContent =
        balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)];
    b.style.left = Math.random() * 95 + "vw";
    b.style.filter = `hue-rotate(${Math.floor(Math.random() * 360)}deg)`;
    const duration = 8 + Math.random() * 6;
    b.style.animationDuration = duration + "s";
    document.body.appendChild(b);
    setTimeout(() => b.remove(), duration * 1000);
}
setInterval(spawnBalloon, 1500);
for (let i = 0; i < 4; i++) setTimeout(spawnBalloon, i * 400);

// Confetti burst on button click
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let particles = [];
function burstConfetti() {
    for (let i = 0; i < 150; i++) {
        particles.push({
            x: canvas.width / 2,
            y: canvas.height / 2,
            vx: (Math.random() - 0.5) * 14,
            vy: (Math.random() - 1.5) * 14,
            size: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * 360,
            rotSpeed: (Math.random() - 0.5) * 10,
            gravity: 0.25,
            life: 100,
        });
    }
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotSpeed;
        p.life -= 1.2;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(p.life / 100, 0);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();

        if (p.life <= 0) particles.splice(i, 1);
    });
    requestAnimationFrame(animateConfetti);
}
animateConfetti();

cakeBtn.addEventListener("click", () => {
    burstConfetti();
    cakeScene.style.display = "block";
    cakeBtn.style.display = "none";
    document.querySelector(".hint").style.display = "none";
    document.getElementById("cakeEmoji").style.animation =
        "pulse 1s ease-in-out 2";
    cakeScene.scrollIntoView({ behavior: "smooth", block: "center" });
});

function blowCandles() {
    const blowSound = new Audio("horn.mp3");
    blowSound.play();
    blowSound.volume = 0.2;
}
