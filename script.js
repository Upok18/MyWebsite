const music = document.getElementById("bgMusic");
const button = document.getElementById("musicButton");

music.volume = 0.02;

button.addEventListener("click", async () => {
    try {
        if (music.paused) {
            music.curentTime = 0;
            await music.play();

            button.textContent = "⏹ Stop Music";
            button.classList.add("playing");
        } else {
            music.pause();
            music.curentTime = 0;
            button.textContent = "▶ Play Music";
            button.classList.remove("playing");
        }
    } catch (error) {
        console.error("Audio error:", error);
    }
});

const memePopup = document.getElementById("memePopup");

document.getElementById("memeButton").addEventListener("click", () => {
    memePopup.showModal();
});

document.getElementById("closeMeme").addEventListener("click", () => {
    memePopup.close();
});

memePopup.addEventListener("click", (event) => {
    if (event.target === memePopup) {
        memePopup.close();
    }
});