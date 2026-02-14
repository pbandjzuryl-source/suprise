const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const letter = document.getElementById("letter");
const closeBtn = document.getElementById("closeBtn");

// Show letter
yesBtn.addEventListener("click", () => {
    letter.classList.remove("hidden");
});

// Close letter
closeBtn.addEventListener("click", () => {
    letter.classList.add("hidden");
});

// Make No button move away
noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * window.innerWidth * 0.6;
    const y = Math.random() * window.innerHeight * 0.6;
    noBtn.style.position = "absolute";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});
