const intro = document.querySelector(".intro");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let displayOpened = false;

function openDisplay() {
    if (displayOpened) {
        return;
    }
    displayOpened = true;
    window.location.replace("./index.html?fromIntro=1");
}

if (intro) {
    if (prefersReducedMotion) {
        openDisplay();
    } else {
        intro.addEventListener("animationend", (event) => {
            if (event.target === intro && event.animationName === "intro-exit") {
                openDisplay();
            }
        }, { once: true });
        window.setTimeout(openDisplay, 2200);
    }
}
