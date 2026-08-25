// ============ RENDU ============
let _lastScene = null;
function render() {
  saveState();
  renderSidebar();
  const stage = document.getElementById('scene-content');
  const isNewScene = _lastScene !== state.scene;
  _lastScene = state.scene;

  if (state.scene === 'title') {
    document.getElementById('scene-bg').innerHTML = `<div class="bg-layer bg-title"></div>`;
    stage.className = 'centered';
    stage.id = 'scene-content';
    stage.innerHTML = renderTitle();
    hidePortrait();
    return;
  }
  if (state.scene === 'create') {
    document.getElementById('scene-bg').innerHTML = `<div class="bg-layer bg-title"></div>`;
    stage.className = 'centered';
    stage.id = 'scene-content';
    stage.innerHTML = renderCreate();
    bindCreate();
    hidePortrait();
    return;
  }

  const sc = scenes[state.scene];
  if (!sc) {
    stage.innerHTML = `<div style="padding:40px; color:var(--blood);">Scène manquante : ${state.scene}</div>`;
    return;
  }
  if (sc.type === 'cliffhanger') {
    setSceneBackground('lac');
    stage.className = 'centered';
    stage.id = 'scene-content';
    stage.innerHTML = renderCliffhanger();
    hidePortrait();
    return;
  }
  if (sc.type === 'location') {
    stage.className = '';
    stage.id = 'scene-content';
    setSceneBackground(sc.bg);
    stage.innerHTML = renderLocation(sc);
    if (isNewScene) stage.querySelector('.scene-header')?.classList.add('scene-enter');
    hidePortrait();
    return;
  }

  // Scène normale : retire la classe centered
  stage.className = '';
  stage.id = 'scene-content';
  setSceneBackground(sc.bg);
  stage.innerHTML = renderScene(sc);
  if (isNewScene) stage.querySelector('.scene-header')?.classList.add('scene-enter');
  typewriteElement(stage.querySelector('.dialogue-line') || stage.querySelector('.narration') || stage.querySelector('.beat'));
}

// ============ EFFET MACHINE À ÉCRIRE ============
let _twTimer = null;
let _twActive = false;

function typewriteElement(el) {
  if (_twTimer) { cancelAnimationFrame(_twTimer); _twTimer = null; }
  const stage = document.getElementById('scene-content');
  if (!el) { _twActive = false; stage.classList.remove('is-typing'); return; }

  const full = el.innerHTML;
  if (!full || !full.trim()) { _twActive = false; stage.classList.remove('is-typing'); return; }

  _twActive = true;
  stage.classList.add('is-typing');
  el.innerHTML = '';

  const speed = 20; // ms par caractère
  let i = 0;
  let acc = 0;
  let last = performance.now();

  function finish() {
    el.innerHTML = full;
    _twActive = false;
    stage.classList.remove('is-typing');
    if (_twTimer) { cancelAnimationFrame(_twTimer); _twTimer = null; }
    window._twSkip = null;
  }

  function step(now) {
    acc += now - last;
    last = now;
    let chars = Math.floor(acc / speed);
    if (chars > 0) acc -= chars * speed;
    while (chars > 0 && i < full.length) {
      if (full[i] === '<') {
        const close = full.indexOf('>', i);
        i = close === -1 ? full.length : close + 1;
      } else {
        i++;
      }
      chars--;
    }
    if (i >= full.length) { finish(); return; }
    el.innerHTML = full.slice(0, i) + '<span class="tw-cursor">▎</span>';
    _twTimer = requestAnimationFrame(step);
  }

  window._twSkip = finish;
  _twTimer = requestAnimationFrame(step);
}

function renderTitle() {
  const hasSave = !!loadState() && loadState().scene !== 'title';
  return `
    <div class="title-screen fade-in">
      <div class="title-mark">Saison 01 · Épisode 01</div>
      <div class="logo-eye logo-eye-lg" aria-label="Montségur"></div>
      <div class="title-main">Les Secrets de Montségur</div>
      <div class="title-sub">La Dispartion de Camille Mercier</div>
      <div class="title-quote">« Ce qui se passe à Montségur reste à Montségur. C'est une tradition, pas une menace. »</div>
      <div class="title-cta">
        ${hasSave ? `<button class="title-btn primary" onclick="continueGame()">Continuer</button>` : ''}
        <button class="title-btn ${hasSave ? '' : 'primary'}" onclick="newGame()">Nouvelle partie</button>
      </div>
      <div class="title-warn">Prototype jouable · Épisode 1 · Environ 30 min</div>
    </div>
  `;
}

// Les deux grilles se redessinent l'une l'autre : changer de visage change les vignettes
// de coupe, changer de coupe change les vignettes de visage. D'où des constructeurs
// séparés, réutilisés par renderCreate et par le rafraîchissement de bindCreate.
function faceGridHtml() {
  const cut = state.avatar.cut || 'c3';
  return Object.keys(PLAYER_AVATAR_META).map(id => {
    const meta = PLAYER_AVATAR_META[id];
    return `
      <button class="face-btn ${state.avatar.photo === id ? 'active' : ''}" data-face-id="${id}">
        <img src="${PLAYER_AVATARS[id + '_' + cut]}" alt="${meta.label}">
        <span class="face-label">${meta.label}</span>
      </button>
    `;
  }).join('');
}

function cutGridHtml() {
  const face = state.avatar.photo;
  if (!face) return `<div class="cut-hint">Choisis d'abord un visage.</div>`;
  return AVATAR_CUTS.map(c => `
    <button class="face-btn ${state.avatar.cut === c.id ? 'active' : ''}" data-cut-id="${c.id}">
      <img src="${PLAYER_AVATARS[face + '_' + c.id]}" alt="${c.label}">
      <span class="face-label">${c.label}</span>
    </button>
  `).join('');
}

function renderCreate() {
  const cursusOpts = [
    { id: 'droit', title: 'Droit', detail: 'Rude, exigeante, la moins prestigieuse sur le papier, la plus dure en réalité. Ouvre les portes de Roshan et Marek.' },
    { id: 'commerce', title: 'SLBS · Commerce', detail: 'Réseau alumni fermé, soirées de gala. Ouvre les portes de Maxence.' },
    { id: 'ingenieur', title: 'ECSL · Ingénieur', detail: 'Filière cybersécurité en pointe. Ouvre les portes d\'Ilyan.' }
  ];

  const traitGroup = AVATAR_OPTIONS.trait.map(o => {
    const active = state.avatar.trait === o.id;
    return `
      <button class="style-btn ${active ? 'active' : ''}" data-avatar-cat="trait" data-avatar-id="${o.id}">
        <span class="style-label">${o.label}</span>
        <span class="style-detail">${o.detail}</span>
      </button>
    `;
  }).join('');

  // Même gabarit que les traits — le handler [data-avatar-cat] les gère tous les deux
  const styleGroup = AVATAR_OPTIONS.style.map(o => {
    const active = state.avatar.style === o.id;
    return `
      <button class="style-btn ${active ? 'active' : ''}" data-avatar-cat="style" data-avatar-id="${o.id}">
        <span class="style-label">${o.label}</span>
        <span class="style-detail">${o.detail}</span>
      </button>
    `;
  }).join('');

  return `
    <div class="create-screen-v2">
      <div class="create-form">
        <div class="create-title">Qui es-tu ?</div>

        <div class="form-section">
          <span class="create-label">Prénom</span>
          <input class="create-input" id="input-name" type="text" maxlength="20" placeholder="Comment on t'appelle ?" value="${state.name || ''}">
        </div>

        <div class="form-section">
          <span class="create-label">Cursus · L2 · Transfert mi-année</span>
          <div class="create-options">
            ${cursusOpts.map(o => `
              <button class="create-opt ${state.cursus === o.id ? 'selected' : ''}" data-cursus="${o.id}">
                <span class="create-opt-title">${o.title}</span>
                <span class="create-opt-detail">${o.detail}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="form-section">
          <span class="create-label">Visage</span>
          <div class="face-grid">${faceGridHtml()}</div>
        </div>

        <div class="form-section">
          <span class="create-label">Coupe</span>
          <div class="cut-grid">${cutGridHtml()}</div>
        </div>

        <div class="form-section">
          <span class="create-label">Allure · bonus de départ</span>
          <div class="style-options">${styleGroup}</div>
        </div>

        <div class="form-section">
          <span class="create-label">Trait dominant · bonus de départ</span>
          <div class="style-options">${traitGroup}</div>
        </div>

        <button class="title-btn primary" id="start-btn" disabled style="align-self:flex-start; margin-top:16px;">
          Commencer l'épisode 1
        </button>
      </div>

      <aside class="create-preview">
        <div class="preview-inner">
          <div class="preview-avatar" id="avatar-preview">
            ${playerAvatarImage(state.avatar) ? `<img src="${playerAvatarImage(state.avatar)}" alt="">` : `<div class="face-placeholder">Choisis un visage</div>`}
          </div>
          <div class="preview-name">${state.name || '—'}</div>
          <div class="preview-cursus">${state.cursus ? {droit:'Droit · L2', commerce:'SLBS · L2', ingenieur:'ECSL · L2'}[state.cursus] : 'Cursus à choisir'}</div>
          ${state.avatar.trait ? `<div class="preview-trait">${opt('trait', state.avatar.trait).label} · ${opt('trait', state.avatar.trait).detail}</div>` : ''}
        </div>
      </aside>
    </div>
  `;
}

function bindCreate() {
  const nameInput = document.getElementById('input-name');
  const startBtn = document.getElementById('start-btn');

  function checkReady() {
    const ok = state.name.trim().length > 0 && state.cursus && state.avatar.photo
      && state.avatar.cut && state.avatar.trait;
    startBtn.disabled = !ok;
    startBtn.style.opacity = ok ? '1' : '0.4';
    startBtn.style.cursor = ok ? 'pointer' : 'not-allowed';
  }

  function refreshPreview() {
    const av = document.getElementById('avatar-preview');
    if (av) {
      const img = playerAvatarImage(state.avatar);
      av.innerHTML = img
        ? `<img src="${img}" alt="">`
        : `<div class="face-placeholder">Choisis un visage</div>`;
    }
    const name = document.querySelector('.preview-name');
    if (name) name.textContent = state.name || '—';
    const cursus = document.querySelector('.preview-cursus');
    if (cursus) cursus.textContent = state.cursus ? {droit:'Droit · L2', commerce:'SLBS · L2', ingenieur:'ECSL · L2'}[state.cursus] : 'Cursus à choisir';
    const trait = document.querySelector('.preview-trait');
    if (state.avatar.trait) {
      const t = opt('trait', state.avatar.trait);
      if (trait) {
        trait.textContent = t.label + ' · ' + t.detail;
      } else {
        const preview = document.querySelector('.preview-inner');
        if (preview) {
          const el = document.createElement('div');
          el.className = 'preview-trait';
          el.textContent = t.label + ' · ' + t.detail;
          preview.appendChild(el);
        }
      }
    }
  }

  nameInput.addEventListener('input', e => {
    state.name = e.target.value;
    refreshPreview();
    checkReady();
  });

  document.querySelectorAll('[data-cursus]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.cursus = btn.dataset.cursus;
      document.querySelectorAll('.create-opt').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      refreshPreview();
      checkReady();
    });
  });

  document.querySelectorAll('[data-avatar-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.avatarCat;
      const id = btn.dataset.avatarId;
      state.avatar[cat] = id;
      // Retire active des boutons de la même catégorie
      document.querySelectorAll(`[data-avatar-cat="${cat}"]`).forEach(b => {
        b.classList.remove('active');
      });
      btn.classList.add('active');
      refreshPreview();
      checkReady();
    });
  });

  // Couleur de cheveux et d'yeux viennent du visage, la coupe de l'axe dédié :
  // les deux alimentent {cheveux} et {yeux} dans le récit.
  function applyLook() {
    const m = PLAYER_AVATAR_META[state.avatar.photo];
    if (!m) return;
    state.avatar.hairColor = m.hairColor;
    state.avatar.eyes = m.eyes;
    state.avatar.hairStyle = cutDef(state.avatar.cut).hairStyle(state.avatar.photo);
  }

  // Les vignettes des deux grilles dépendent l'une de l'autre : on les redessine
  // ensemble, puis on rebranche les boutons puisque innerHTML a remplacé les nœuds.
  function refreshAvatarGrids() {
    const faces = document.querySelector('.face-grid');
    if (faces) faces.innerHTML = faceGridHtml();
    const cuts = document.querySelector('.cut-grid');
    if (cuts) cuts.innerHTML = cutGridHtml();
    bindAvatarButtons();
  }

  function bindAvatarButtons() {
    document.querySelectorAll('[data-face-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.avatar.photo = btn.dataset.faceId;
        applyLook();
        refreshAvatarGrids();
        refreshPreview();
        checkReady();
      });
    });

    document.querySelectorAll('[data-cut-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.avatar.cut = btn.dataset.cutId;
        applyLook();
        refreshAvatarGrids();
        refreshPreview();
        checkReady();
      });
    });
  }
  bindAvatarButtons();

  startBtn.addEventListener('click', () => {
    if (state.name.trim() && state.cursus && state.avatar.photo && state.avatar.cut && state.avatar.trait) {
      // Appliquer les bonus stat du trait puis de l'allure
      const trait = opt('trait', state.avatar.trait);
      state.stats[trait.stat] = Math.min(100, state.stats[trait.stat] + trait.bonus);
      const allure = opt('style', state.avatar.style);
      state.stats[allure.stat] = Math.min(100, state.stats[allure.stat] + allure.bonus);
      state.scene = 'prologue';
      state.beatIndex = 0;
      render();
    }
  });
  checkReady();
}

// Résout tous les blocs (y compris dynamiques) d'une scène
function resolveBlocks(sc) {
  const blocks = [];
  for (const bl of sc.blocks) {
    if (bl.type === 'dynamic') {
      const result = bl.fn(state);
      if (result.blocks) blocks.push(...result.blocks);
      if (result.aff) {
        const flagKey = `dyn_${state.scene}`;
        if (!state.flags[flagKey]) {
          for (const k in result.aff) {
            state.aff[k] = Math.min(100, state.aff[k] + result.aff[k]);
          }
          state.flags[flagKey] = true;
        }
      }
    } else {
      blocks.push(bl);
    }
  }
  return blocks;
}

// Barre d'affection verticale à droite avec le perso actuellement à l'écran
function renderAffBadge(liId) {
  if (!liId) return '';
  const aff = (state.aff && state.aff[liId]) || 0;
  // Échelle : -100 (haine) → 0 (neutre, milieu de la barre) → +100 (amour max)
  const clampedAff = Math.max(-100, Math.min(100, aff));
  // Convertir en hauteur de la barre : -100 = 0%, 0 = 50%, +100 = 100%
  const pct = (clampedAff + 100) / 2;
  const isMaxed = aff >= 100;
  const isHated = aff <= -100;
  // Le nom vient de LI, pas de la clé : « leah » s'affiche « Léa »
  const displayName = (LI[liId] && LI[liId].name) || (liId[0].toUpperCase() + liId.slice(1));
  const displayScore = aff > 0 ? `+${aff}` : `${aff}`;
  return `
    <div class="aff-bar" title="Affection avec ${displayName} : ${displayScore}${isMaxed ? ' — MAX' : ''}${isHated ? ' — HAINE' : ''}">
      <div class="aff-bar-name">${displayName}</div>
      <div class="aff-bar-track">
        <div class="aff-bar-neutral"></div>
        <div class="aff-bar-fill ${isMaxed ? 'maxed' : ''} ${isHated ? 'hated' : ''}" style="height: ${pct}%;"></div>
      </div>
      <div class="aff-bar-heart ${isMaxed ? 'maxed' : ''} ${isHated ? 'hated' : ''}">
        <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 28 C 4 20, 2 12, 8 7 C 12 4, 16 7, 16 11 C 16 7, 20 4, 24 7 C 30 12, 28 20, 16 28 Z"/>
        </svg>
      </div>
      <div class="aff-bar-score ${aff < 0 ? 'negative' : ''}">${displayScore}</div>
    </div>
  `;
}

function renderScene(sc) {
  const blocks = resolveBlocks(sc);

  // Clamp beatIndex
  if (state.beatIndex < 0) state.beatIndex = 0;
  if (state.beatIndex >= blocks.length) state.beatIndex = blocks.length - 1;

  const currentBeat = blocks[state.beatIndex];
  const isLastBeat = state.beatIndex >= blocks.length - 1;

  // Portrait : basé sur le dernier speaker LI vu jusqu'à la beat courante
  const portraitInfo = findActivePortraitFor(blocks.slice(0, state.beatIndex + 1), sc);
  if (portraitInfo) {
    setTimeout(() => showPortrait(portraitInfo.liId, portraitInfo.emotion), 30);
  } else {
    setTimeout(() => hidePortrait(), 30);
  }
  const hasPortrait = !!portraitInfo;

  // Générer le HTML de la beat courante
  const beatHtml = renderBeat(currentBeat);

  // Choix ou continue : uniquement à la dernière beat
  let actionsHtml = '';
  let showAdvance = !isLastBeat;

  if (isLastBeat) {
    if (sc.choices) {
      actionsHtml = `<div class="choices">
        ${sc.choices.map((c, i) => {
          const label = typeof c.label === 'function' ? c.label(state) : c.label;
          const locked = c.requires && !c.requires(state);
          return `
            <button class="choice ${locked ? 'locked' : ''}" data-choice="${i}" ${locked ? 'disabled' : ''}>
              <span>${label}</span>
              ${locked ? '<span class="choice-req">Verrouillé</span>' : (c.hint ? `<span class="choice-hint">${c.hint}</span>` : '')}
            </button>
          `;
        }).join('')}
      </div>`;
    } else if (sc.continue) {
      actionsHtml = `<div class="choices continue-only">
        <button class="continue" data-continue="${sc.continue}">Continuer →</button>
      </div>`;
    }
  }

  const html = `
    ${renderAffBadge(portraitInfo ? portraitInfo.liId : null)}
    <div class="scene-header">
      <div class="episode-tag">${sc.episode || 'Épisode 1 · Meute'}</div>
      <div class="scene-tag">${sc.tag || ''}</div>
    </div>
    <div class="scene-middle"></div>
    <div class="scene-bottom">
      <div class="scene-body ${hasPortrait ? '' : 'no-portrait'} ${showAdvance ? 'advance-hint' : ''}" data-advance="${showAdvance ? '1' : '0'}">
        ${beatHtml}
        ${showAdvance ? '<div class="advance-indicator">▼</div>' : ''}
      </div>
      ${actionsHtml}
    </div>
  `;

  setTimeout(() => bindSceneButtons(sc, blocks), 0);
  return html;
}

function renderBeat(bl) {
  if (!bl) return '';
  if (bl.type === 'narration') {
    return `<div class="narration ${bl.small ? 'small' : ''}" key="${state.beatIndex}">${applyNarrativeTokens(bl.text)}</div>`;
  }
  if (bl.type === 'dialogue') {
    const isYou = bl.speaker === 'Toi';
    const speakerDisplay = isYou && state.name ? state.name : bl.speaker;
    return `
      <div class="dialogue ${bl.mood || ''} ${isYou ? 'you' : ''}" key="${state.beatIndex}">
        <div class="dialogue-speaker">${speakerDisplay}</div>
        <div class="dialogue-line">${applyNarrativeTokens(bl.text)}</div>
      </div>
    `;
  }
  if (bl.type === 'beat') {
    return `<div class="beat" key="${state.beatIndex}">${applyNarrativeTokens(bl.text)}</div>`;
  }
  return '';
}

function advanceBeat() {
  state.beatIndex++;
  render();
}

function bindSceneButtons(sc, blocks) {
  // Clic pour avancer sur le bandeau
  const advanceZone = document.querySelector('[data-advance="1"]');
  if (advanceZone) {
    advanceZone.addEventListener('click', (e) => {
      if (e.target.closest('.choice, .continue')) return;
      if (_twActive && window._twSkip) { window._twSkip(); return; }
      advanceBeat();
    });
  }

  // Aussi : clic sur zone vide du stage pour avancer
  const middle = document.querySelector('.scene-middle');
  if (middle && state.beatIndex < blocks.length - 1) {
    middle.style.cursor = 'pointer';
    middle.addEventListener('click', () => {
      if (_twActive && window._twSkip) { window._twSkip(); return; }
      advanceBeat();
    });
  }

  // Choix
  document.querySelectorAll('[data-choice]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = parseInt(btn.dataset.choice);
      const choice = sc.choices[idx];
      if (choice.requires && !choice.requires(state)) return;
      applyEffects(choice.effects);
      state.scene = choice.next;
      state.beatIndex = 0; // Reset pour la nouvelle scène
      render();
    });
  });
  document.querySelectorAll('[data-continue]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      state.scene = btn.dataset.continue;
      state.beatIndex = 0; // Reset pour la nouvelle scène
      render();
    });
  });

  // Raccourci clavier : espace ou flèche droite pour avancer
  if (!window._keyListenerAdded) {
    window.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'ArrowRight' || e.key === 'Enter') {
        if (_twActive && window._twSkip) { e.preventDefault(); window._twSkip(); return; }
        const advZone = document.querySelector('[data-advance="1"]');
        if (advZone) {
          e.preventDefault();
          advanceBeat();
        }
      }
    });
    window._keyListenerAdded = true;
  }
}

// ============ LIEUX — déplacement libre ============

// Format natif de tous les décors — sert à rejouer le calcul de `background-size: cover`
const BG_W = 1672, BG_H = 941;

const HOTSPOT_ICONS = {
  door: '⌂',
  window: '◻',
  path: '↑',
  stairs: '⇑',
  'arrow-left': '←',
  'arrow-right': '→',
  search: '🔍'
};

// Le décor est affiché en `cover` : il déborde du cadre dès que la fenêtre n'est pas
// en 16:9. On refait le même calcul pour poser chaque pastille sur son élément du décor.
function layoutHotspots() {
  const layer = document.querySelector('.hotspot-layer');
  if (!layer) return;
  const { width: cw, height: ch } = layer.getBoundingClientRect();
  if (!cw || !ch) return;
  const scale = Math.max(cw / BG_W, ch / BG_H);
  const w = BG_W * scale, h = BG_H * scale;
  const ox = (cw - w) / 2, oy = (ch - h) / 2;
  layer.querySelectorAll('.hotspot').forEach(el => {
    el.style.left = `${ox + (parseFloat(el.dataset.x) / 100) * w}px`;
    el.style.top  = `${oy + (parseFloat(el.dataset.y) / 100) * h}px`;
  });
}
window.addEventListener('resize', layoutHotspots);

// Cherche, parmi les rencontres SCÉNARISÉES du lieu ciblé par une sortie, celle qui doit
// se déclencher — utilisé pour afficher la pastille sur la sortie.
// Volontairement pure : elle est appelée pendant le rendu, elle ne doit rien tirer.
function findLocationEncounter(targetKey) {
  const target = scenes[targetKey];
  if (!target || !target.encounters) return null;
  return target.encounters.find(enc => enc.condition(state)) || null;
}

// Décide qui accueille la joueuse à son arrivée dans `targetKey` : d'abord les rencontres
// scénarisées, sinon un tirage pondéré dans le pool du lieu (avec une chance de personne).
// Appelée UNIQUEMENT au clic sur une sortie — jamais pendant render(), sinon chaque
// réaffichage relancerait un tirage et la pastille spoilerait le résultat.
function rollLocationEncounter(targetKey) {
  const scripted = findLocationEncounter(targetKey);
  if (scripted) {
    state.flags[`encounter_seen_${targetKey}`] = true;
    return scripted.scene;
  }

  const pool = (scenes[targetKey] || {}).pool;
  if (!pool || !pool.entries) return null;

  const candidates = pool.entries.filter(e =>
    (!e.once || !state.flags[`rnd_${e.scene}`]) &&
    (!e.when || e.when(state))
  );
  if (!candidates.length) return null;

  const total = candidates.reduce((sum, e) => sum + (e.weight || 10), pool.emptyWeight || 0);
  let roll = Math.random() * total;
  for (const e of candidates) {
    roll -= (e.weight || 10);
    if (roll < 0) {
      state.flags[`rnd_${e.scene}`] = true;
      return e.scene;
    }
  }
  return null; // le poids « personne » l'a emporté
}

function renderLocation(sc) {
  const energyMax = state.energyMax || 3;
  const energy = state.energy ?? energyMax;
  const exhausted = energy <= 0;

  const hotspotsHtml = exhausted ? '' : `
    <div class="hotspot-layer">
      ${sc.exits.map((ex, i) => {
        if (ex.x == null || ex.y == null) return '';
        const enc = findLocationEncounter(ex.to);
        const icon = HOTSPOT_ICONS[ex.icon] || '•';
        return `
          <button class="hotspot${enc ? ' has-encounter' : ''}" data-exit="${i}"
                  data-x="${ex.x}" data-y="${ex.y}" title="${ex.label}">
            <span class="hotspot-dot">${icon}</span>
            <span class="hotspot-label">${ex.label}${enc ? `<span class="hotspot-hint">${enc.hint}</span>` : ''}</span>
          </button>
        `;
      }).join('')}
    </div>
  `;

  const exitsHtml = exhausted ? '' : `
    <button class="location-travel-toggle" data-travel-toggle>Se déplacer ▾</button>
    <div class="location-exits collapsed">
      ${sc.exits.map((ex, i) => {
        const enc = findLocationEncounter(ex.to);
        const hint = enc ? enc.hint : null;
        return `
          <button class="choice" data-exit="${i}">
            <span>${ex.label}</span>
            ${hint ? `<span class="choice-hint">${hint}</span>` : ''}
          </button>
        `;
      }).join('')}
    </div>
  `;

  const continueHtml = exhausted ? `
    <div class="choices continue-only">
      <button class="continue" data-continue="${sc.onExhausted}">Continuer →</button>
    </div>
  ` : '';

  const energyDots = '●'.repeat(energy) + '○'.repeat(Math.max(energyMax - energy, 0));

  const html = `
    ${hotspotsHtml}
    <div class="scene-header">
      <div class="episode-tag">${sc.episode || ''}</div>
      <div class="scene-tag">${sc.tag || ''}</div>
      <div class="location-energy" title="Énergie restante">${energyDots}</div>
    </div>
    <div class="scene-middle"></div>
    <div class="scene-bottom location-bottom">
      <div class="location-panel">
        <div class="location-name">${sc.name}</div>
        <div class="location-desc">${applyNarrativeTokens(sc.description)}</div>
      </div>
      ${exhausted ? `<div class="location-panel location-exhausted">Tu n'as plus le temps de traîner. L'amphi t'attend.</div>` : ''}
      ${exitsHtml}
      ${continueHtml}
    </div>
  `;

  setTimeout(() => { bindLocationButtons(sc); layoutHotspots(); }, 0);
  return html;
}

function bindLocationButtons(sc) {
  // Couvre à la fois les pastilles du décor et les boutons de la liste de secours
  document.querySelectorAll('[data-exit]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = parseInt(btn.dataset.exit);
      const ex = sc.exits[idx];
      state.energy = Math.max(0, (state.energy ?? (state.energyMax || 3)) - (ex.cost || 1));

      // Seul un déplacement tire une rencontre : revenir d'une scène via `continue`
      // ne relance rien et ne recoûte pas d'énergie.
      state.scene = rollLocationEncounter(ex.to) || ex.to;
      state.beatIndex = 0;
      render();
    });
  });

  const toggle = document.querySelector('[data-travel-toggle]');
  if (toggle) {
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const list = document.querySelector('.location-exits');
      if (!list) return;
      const collapsed = list.classList.toggle('collapsed');
      toggle.textContent = collapsed ? 'Se déplacer ▾' : 'Se déplacer ▴';
    });
  }

  document.querySelectorAll('[data-continue]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      state.scene = btn.dataset.continue;
      state.beatIndex = 0;
      render();
    });
  });
}

// Contenu de fin d'épisode, indexé par clé de scène 'cliffhanger'.
// Permet à chaque fin d'épisode d'afficher son propre texte plutôt que
// de retomber systématiquement sur l'écran de fin de l'épisode 1.
const EPISODE_ENDINGS = {
  ep1_cliffhanger: {
    tag: `Fin de l'épisode 1`,
    title: 'MEUTE',
    text: `Nuit. Quelque part hors du campus, une main gantée pose un téléphone sur un bureau en bois sombre. Une bague à chevalière brille sous la lampe. Sur le sceau, une tête de loup.`,
    nextText: `À suivre — Épisode 2 · Silence radio`,
    next: 'ep2_intro',
    nextLabel: 'Épisode 2 →'
  },
  ep3_end: {
    tag: `Fin de l'épisode 3`,
    title: 'TÉMOINS',
    text: `La même berline allemande, la même plaque. Elle ne s'arrête pas pour toi ce soir — elle vérifie, simplement, que tu es toujours là où on t'a laissée. Quelque part sur le campus, quelqu'un tient un décompte, et tu ne sais pas ce qu'il compte.`,
    nextText: `À suivre — Épisode 4 · La chapelle`,
    next: 'ep4_intro',
    nextLabel: 'Épisode 4 →'
  },
  ep4_cliffhanger: {
    tag: `Fin de l'épisode 4`,
    title: 'CHAPELLE',
    text: `La chapelle est fermée au public depuis 1998, officiellement pour cause de travaux qui n'ont jamais commencé. Tu en as maintenant la clé — ou ce qui y ressemble. Ce que tu as vu ce soir sous la pierre ne se dénonce pas à un mail de la direction.`,
    nextText: `À suivre — Épisode 5`,
    next: null,
    nextLabel: null
  }
};

function renderCliffhanger() {
  const ending = EPISODE_ENDINGS[state.scene] || EPISODE_ENDINGS.ep1_cliffhanger;
  const routeLabel = {
    spectatrice: 'Route · Spectatrice',
    enqueteuse: 'Route · Enquêteuse',
    alerte: 'Route · Lanceuse d\'alerte'
  }[state.route] || 'Route · Neutre';

  const topLI = Object.entries(state.aff).sort((a,b) => b[1] - a[1])[0];
  const topStat = Object.entries(state.stats).sort((a,b) => b[1] - a[1])[0];

  return `
    <div class="cliffhanger fade-in">
      <div class="cliff-tag">${ending.tag}</div>
      <div class="cliff-title">${ending.title}</div>
      <div class="cliff-text">
        ${ending.text}
      </div>
      <div class="cliff-text" style="color:var(--blood); font-size:15px; letter-spacing:2px; text-transform:uppercase; font-style:normal; font-family:var(--mono);">
        ${ending.nextText}
      </div>

      <div class="cliff-recap">
        <div class="cliff-recap-label">Ton parcours</div>
        <div class="cliff-recap-line"><span>Nom</span><strong>${state.name}</strong></div>
        <div class="cliff-recap-line"><span>Cursus</span><strong>${{droit:'Droit',commerce:'SLBS',ingenieur:'ECSL'}[state.cursus]}</strong></div>
        <div class="cliff-recap-line"><span>Positionnement</span><strong>${routeLabel}</strong></div>
        <div class="cliff-recap-line"><span>Trait dominant</span><strong>${STATS[topStat[0]]} · ${topStat[1]}</strong></div>
        <div class="cliff-recap-line"><span>Lien le plus fort</span><strong>${LI[topLI[0]].name} · ${topLI[1]}</strong></div>
      </div>

      <div class="title-cta" style="margin-top:20px;">
        ${ending.next ? `<button class="title-btn primary" onclick="continueToEpisode('${ending.next}')">${ending.nextLabel}</button>` : ''}
        <button class="title-btn" onclick="goTitle()">Menu principal</button>
        <button class="title-btn" onclick="if(confirm('Recommencer depuis le début ?')) { clearSave(); goTitle(); }">Recommencer</button>
      </div>

      <div class="title-warn" style="margin-top:20px;">
        ${ending.next
          ? 'Continue pour découvrir la suite de l\'enquête.'
          : 'Rejoue avec des choix différents pour explorer d\'autres routes.'}
      </div>
    </div>
  `;
}

function continueToEpisode(sceneKey) {
  state.scene = sceneKey;
  state.beatIndex = 0;
  render();
}

function newGame() {
  clearSave();
  state.scene = 'create';
  render();
}

function continueGame() {
  const s = loadState();
  if (s) { state = s; render(); }
}

// ============ NAV ICONS - PANEL OBJECTIFS ============
(function initNav() {
  const questBtn = document.querySelector('[data-nav="quests"]');
  const overlay = document.getElementById('quests-overlay');
  const closeBtn = document.getElementById('quests-close');
  const content = document.getElementById('quests-content');

  function renderQuests() {
    const cur = scenes[state.scene];
    const met = state.met || {};
    const metList = Object.keys(met).filter(k => met[k]).map(k => LI_ROLE[k] ? k : k).map(k => `<div style="padding:6px 0; border-bottom:1px solid var(--border);"><strong style="color:var(--gold);">✓</strong> Rencontré : ${k[0].toUpperCase() + k.slice(1)}</div>`).join('');
    const affScores = Object.entries(state.aff || {}).filter(([_,v]) => v > 0).map(([k,v]) => `<div style="padding:4px 0;"><span style="color:var(--gold);">◆</span> ${k[0].toUpperCase() + k.slice(1)} — affection ${v}</div>`).join('');
    content.innerHTML = `
      <div style="background:var(--bg-elevated); border:1px solid var(--gold-accent); border-radius:8px; padding:14px; margin-bottom:16px;">
        <div style="font-size:10px; letter-spacing:1.5px; text-transform:uppercase; color:var(--gold); margin-bottom:6px;">Scène actuelle</div>
        <div style="font-weight:500;">${cur ? (cur.tag || cur.episode || state.scene) : state.scene}</div>
      </div>
      <div style="font-size:10px; letter-spacing:1.5px; text-transform:uppercase; color:var(--text-mute); margin-bottom:8px;">Rencontres</div>
      ${metList || '<div style="color:var(--text-mute); font-style:italic; font-size:12px;">Aucune rencontre notable pour l\'instant.</div>'}
      <div style="height:16px;"></div>
      <div style="font-size:10px; letter-spacing:1.5px; text-transform:uppercase; color:var(--text-mute); margin-bottom:8px;">Affection</div>
      ${affScores || '<div style="color:var(--text-mute); font-style:italic; font-size:12px;">Aucun lien tissé pour l\'instant.</div>'}
    `;
  }

  if (questBtn) {
    questBtn.addEventListener('click', () => {
      renderQuests();
      overlay.style.display = 'block';
    });
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', () => { overlay.style.display = 'none'; });
  }
})();

// ============ INIT ============
render();

// ============ THEME TOGGLE ============
(function initTheme() {
  const stored = localStorage.getItem('sl_theme') || 'light';
  document.documentElement.setAttribute('data-theme', stored);
  updateThemeIcon(stored);

  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.addEventListener('click', () => {
      const curr = document.documentElement.getAttribute('data-theme') || 'light';
      const next = curr === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('sl_theme', next);
      updateThemeIcon(next);
    });
  }

  function updateThemeIcon(theme) {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    if (theme === 'light') {
      // Icône lune (pour passer en sombre)
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
      btn.title = 'Passer en mode sombre';
    } else {
      // Icône soleil (pour passer en clair)
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2 M12 20v2 M4 12H2 M22 12h-2 M6 6L4.5 4.5 M19.5 19.5L18 18 M6 18l-1.5 1.5 M19.5 4.5L18 6"/></svg>';
      btn.title = 'Passer en mode clair';
    }
  }
})();
