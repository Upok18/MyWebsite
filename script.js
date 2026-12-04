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