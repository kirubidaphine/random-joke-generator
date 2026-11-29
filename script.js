const backupJokes = [
  { setup: 'Why did the bicycle fall over?', punchline: 'Because it was two-tired.' },
  { setup: 'What do you call a bear with no teeth?', punchline: 'A gummy bear.' },
  { setup: 'Why did the computer go to the doctor?', punchline: 'It had a virus.' }
];
const button = document.getElementById('next');
const status = document.getElementById('status');
let backupIndex = 0;

function showJoke(joke) {
  document.getElementById('setup').textContent = joke.setup;
  document.getElementById('punchline').textContent = joke.punchline;
}

async function loadJoke() {
  button.disabled = true;
  status.textContent = 'Loading joke...';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4000);
  try {
    const response = await fetch('https://official-joke-api.appspot.com/random_joke', { signal: controller.signal });
    if (!response.ok) throw new Error('API unavailable');
    const joke = await response.json();
    if (typeof joke.setup !== 'string' || typeof joke.punchline !== 'string') {
      throw new Error('Invalid joke');
    }
    showJoke(joke);
    status.textContent = '';
  } catch (error) {
    showJoke(backupJokes[backupIndex]);
    backupIndex = (backupIndex + 1) % backupJokes.length;
    status.textContent = 'Unable to reach the joke API. Showing a backup joke instead.';
  } finally {
    clearTimeout(timeout);
    button.disabled = false;
  }
}
button.addEventListener('click', loadJoke);
loadJoke();
