// Backup jokes in case the API fails
const backupJokes = [
    "Why did the bicycle fall over? Because it was two-tired.",
    "What do you call a bear with no teeth? A gummy bear.",
    "Why was the math book sad? It had too many problems."
];

async function getJoke() {
    const joke = document.getElementById("joke");
    const message = document.getElementById("message");

    message.textContent = "";
    joke.textContent = "Loading joke...";

    try {
        const response = await fetch(
            "https://official-joke-api.appspot.com/random_joke",
            { signal: AbortSignal.timeout(5000) }
        );

        if (!response.ok) {
            throw new Error("API failed");
        }

        const data = await response.json();

        joke.textContent = data.setup + " " + data.punchline;

    } catch (error) {
        const random = Math.floor(Math.random() * backupJokes.length);

        joke.textContent = backupJokes[random];
        message.textContent = "API unavailable. Showing a backup joke.";
    }
}

// Load a joke when the page opens
getJoke();
