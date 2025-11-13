// 🎮 play.js — distinct theme music + correct scene loading

const THEME_MUSIC = {
  forest: '/assets/sounds/birds.mp3',
  cave: '/assets/sounds/water.wav',
  castle: '/assets/sounds/castle_echo.mp3',
  city: '/assets/sounds/city.wav',
  space: '/assets/sounds/hum.wav'
};

let allScenes = [];
let currentScene = null;
let currentAudio = null;
let visitedScenes = [];
let historyStack = [];

// 🗂 Fetch all scenes
async function fetchScenesList() {
  try {
    const res = await fetch('/api/scenes');
    const data = await res.json();
    allScenes = Array.isArray(data) ? data : [];
    return allScenes;
  } catch (err) {
    console.error('fetchScenesList error:', err);
    return [];
  }
}

// 🔍 Fetch one scene
async function fetchSceneById(id) {
  try {
    const res = await fetch('/api/scenes/' + id);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

// 🧭 Pick first scene
function getFirstScene() {
  if (!allScenes.length) return null;
  const first = allScenes.find(s => (s.title || '').toLowerCase().includes('scene 1'));
  return first || allScenes[0];
}

// ✍️ Typewriter
function typeWriterEffect(el, text) {
  el.textContent = '';
  let i = 0;
  const speed = 25;
  const interval = setInterval(() => {
    if (i < text.length) el.textContent += text[i++];
    else clearInterval(interval);
  }, speed);
}

// 🎧 Play theme music
function playThemeMusic(theme) {
  if (currentAudio) currentAudio.pause();
  const src = THEME_MUSIC[theme] || THEME_MUSIC.forest;
  const audio = new Audio(src);
  audio.loop = true;
  audio.volume = 0.4;
  audio.play().catch(() => {
    document.body.addEventListener('click', () => audio.play(), { once: true });
  });
  currentAudio = audio;
}

// 🎮 Load scene
async function loadScene(id) {
  const card = document.getElementById('card');
  card.classList.add('hidden');
  await new Promise(r => setTimeout(r, 300));

  let scene;
  if (!id) {
    if (!allScenes.length) await fetchScenesList();
    scene = getFirstScene();
  } else {
    scene = await fetchSceneById(id);
  }
  if (!scene) return;

  if (currentScene) historyStack.push(currentScene._id);
  currentScene = scene;
  visitedScenes.push(scene.title);

  document.getElementById('sceneTitle').textContent = scene.title || 'Untitled';
  typeWriterEffect(document.getElementById('sceneDesc'), scene.description || '');

  if (window.setTheme) window.setTheme(scene.theme || 'forest');
  playThemeMusic(scene.theme || 'forest');

  const choicesDiv = document.getElementById('choices');
  choicesDiv.innerHTML = '';
  if (!scene.choices || !scene.choices.length) {
    choicesDiv.innerHTML = '<p>🌟 The End — or is it?</p>';
  } else {
    for (const choice of scene.choices) {
      const btn = document.createElement('button');
      btn.textContent = choice.text || 'Continue';
      btn.onclick = async () => {
        if (choice.target) loadScene(choice.target);
      };
      choicesDiv.appendChild(btn);
    }
  }

  setTimeout(() => card.classList.remove('hidden'), 100);
}

// 🔁 Restart
async function startGame() {
  visitedScenes = [];
  historyStack = [];
  if (!allScenes.length) await fetchScenesList();
  const first = getFirstScene();
  if (first) loadScene(first._id);
}

// 🔙 Back
document.getElementById('backBtn').addEventListener('click', () => {
  if (!historyStack.length) return;
  const prev = historyStack.pop();
  loadScene(prev);
});

// 🏠 Home
document.querySelectorAll('#homeBtn, #homeBtn2').forEach(btn =>
  btn.addEventListener('click', () => (window.location.href = './index.html'))
);

// 🔁 Restart
document.getElementById('restartBtn').addEventListener('click', startGame);

// 🏁 Init — respect ?id= param
window.addEventListener('DOMContentLoaded', async () => {
  await fetchScenesList();

  const params = new URLSearchParams(window.location.search);
  const sceneIdFromUrl = params.get('id');

  if (sceneIdFromUrl) {
    console.log('🎮 Opening scene from list:', sceneIdFromUrl);
    await loadScene(sceneIdFromUrl);
  } else {
    const first = getFirstScene();
    if (first) loadScene(first._id);
  }
});
