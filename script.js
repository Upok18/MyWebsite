const music = document.getElementById("bgMusic");
const button = document.getElementById("musicButton");

music.volume = 0.10;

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

// Update the last updated date
function formatTimeAgo(date) {
    const diffSeconds = Math.round((Date.now() - date.getTime()) / 1000);
    const rtf = new Intl.RelativeTimeFormat(navigator.language || "en", {
      numeric: "auto",
    });

    const units = [
      ["year", 31536000],
      ["month", 2592000],
      ["day", 86400],
      ["hour", 3600],
      ["minute", 60],
      ["second", 1],
    ];

    for (const [unit, secondsInUnit] of units) {
      if (Math.abs(diffSeconds) >= secondsInUnit || unit === "second") {
        return rtf.format(Math.trunc(diffSeconds / secondsInUnit), unit);
      }
    }
  }

  console.log("update Function Running!")
  function updateLastUpdatedBadge() {
    const el = document.getElementById("last-updated");
    if (!el) return;

    const rawDate = el.getAttribute("datetime") || document.lastModified;
    const updatedAt = new Date(rawDate);
    if (Number.isNaN(updatedAt.getTime())) return;

    el.textContent = formatTimeAgo(updatedAt);
    el.title = updatedAt.toLocaleString();
  }

  updateLastUpdatedBadge();
  setInterval(updateLastUpdatedBadge, 60_000);