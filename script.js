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

let lastUpdatedDate = null;

async function updateLastUpdated() {
    const el = document.getElementById("last-updated");
    if (!el) return;

    try {
        const response = await fetch(
            "https://api.github.com/repos/Upok18/MyWebsite/commits?per_page=1"
        );

        if (!response.ok) {
            const errorDetails = await response.text();
            throw new Error(`${response.status}: ${errorDetails}`);
        }

        const commits = await response.json();

        if (!commits.length) throw new Error("No commits found");

        lastUpdatedDate = new Date(commits[0].commit.committer.date);

        el.dateTime = lastUpdatedDate.toISOString();
        el.title = lastUpdatedDate.toLocaleString();

        refreshRelativeTime();

    } catch (error) {
        console.error("Could not fetch update date:", error);
        el.textContent = "Unavailable";
    }
}

function refreshRelativeTime() {
    const el = document.getElementById("last-updated");
    if (!el || !lastUpdatedDate) return;

    el.textContent = formatTimeAgo(lastUpdatedDate);
}

updateLastUpdated();
setInterval(refreshRelativeTime, 60000);