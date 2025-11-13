console.log('✅ game.js loaded');

document.addEventListener('DOMContentLoaded', () => {
  const startBtn = document.getElementById('startBtn');
  const homeSection = document.getElementById('homeSection');
  const gameSection = document.getElementById('gameSection');
  const sceneTitle = document.getElementById('sceneTitle');
  const sceneDesc = document.getElementById('sceneDesc');
  const choicesDiv = document.getElementById('choices');
  const restartBtn = document.getElementById('restartBtn');
  const backBtn = document.getElementById('backBtn');

  let historyStack = [];

  startBtn.addEventListener('click', async () => {
    await showStartScene();
  });

  restartBtn.addEventListener('click', async () => {
    historyStack = [];
    await showStartScene();
  });

  backBtn.addEventListener('click', async () => {
    if (historyStack.length <= 1) return alert('No previous scene');
    historyStack.pop(); // current
    const prev = historyStack.pop();
    if (prev) await loadAndRenderScene(prev);
  });

  async function showStartScene() {
    // hide home, show game section with fade
    homeSection.style.display = 'none';
    gameSection.classList.remove('hidden');

    try {
      await loadStartScene();
    } catch (err) {
      console.error(err);
      alert('Error loading scene. Make sure you created at least one scene (Add Scene).');
    }
  }

  async function loadStartScene() {
    const res = await fetch('/api/scenes/start/first');
    if (!res.ok) {
      const json = await res.json().catch(()=>({}));
      throw new Error(json.error || 'No start scene');
    }
    const scene = await res.json();
    await renderScene(scene);
  }

  async function loadAndRenderScene(idOrScene) {
    let scene;
    if (typeof idOrScene === 'string' && idOrScene) {
      const res = await fetch('/api/scenes/' + idOrScene);
      if (!res.ok) return alert('Scene not found');
      scene = await res.json();
    } else {
      scene = idOrScene;
    }
    await renderScene(scene);
  }

  async function renderScene(scene) {
    if (!scene) return alert('No scene to render');
    // push id to history
    historyStack.push(scene._id);

    // fade out content
    gameSection.style.opacity = 0;
    await wait(300);

    // update content
    sceneTitle.textContent = scene.title || 'Untitled';
    sceneDesc.textContent = scene.description || '';

    // render choices
    choicesDiv.innerHTML = '';
    (scene.choices || []).forEach((c, idx) => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.textContent = c.text || `Choice ${idx+1}`;
      btn.addEventListener('click', async () => {
        if (!c.target) {
          alert('This choice is not linked yet. Link it in Add Scene.');
          return;
        }
        await loadAndRenderScene(c.target);
      });
      choicesDiv.appendChild(btn);
    });

    // fade in
    await wait(100);
    gameSection.style.opacity = 1;
  }

  function wait(ms) { return new Promise(res => setTimeout(res, ms)); }
});





