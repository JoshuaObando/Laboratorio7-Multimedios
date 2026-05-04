// ====================== DATA ======================
const COURSE = {
  title: 'Frontend Developer',
  phases: [
    {
      id: 'phase-1',
      label: 'Fundamentos',
      topics: [
        { id: 'terminal', icon: '>_', label: 'Terminal', phase: 'Fundamentos' },
        { id: 'git', icon: '⎇', label: 'Git', phase: 'Fundamentos' },
        { id: 'markdown', icon: '≡', label: 'Markdown', phase: 'Fundamentos' },
        { id: 'vscode', icon: '⬡', label: 'VS Code', phase: 'Fundamentos' },
      ]
    },
    {
      id: 'phase-2',
      label: 'La Web',
      topics: [
        { id: 'html', icon: '</>', label: 'HTML', phase: 'La Web' },
        { id: 'css', icon: '✦', label: 'CSS', phase: 'La Web' },
        { id: 'responsive', icon: '⊡', label: 'Responsive', phase: 'La Web' },
        { id: 'accesibilidad', icon: '♿', label: 'A11y', phase: 'La Web' },
      ]
    },
    {
      id: 'phase-3',
      label: 'JavaScript',
      topics: [
        { id: 'js-fundamentos', icon: 'JS', label: 'JS Bases', phase: 'JavaScript' },
        { id: 'js-avanzado', icon: '⚡', label: 'JS Avanz.', phase: 'JavaScript' },
        { id: 'js-modulos', icon: '◫', label: 'Módulos', phase: 'JavaScript' },
        { id: 'typescript', icon: 'TS', label: 'TypeScript', phase: 'JavaScript' },
      ]
    }
  ]
};

const topicMap = {};
COURSE.phases.forEach(phase => {
  phase.topics.forEach(topic => {
    topicMap[topic.id] = topic;
  });
});

// ====================== WEB COMPONENTS ======================

// PhaseGroup
class PhaseGroup extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }
  connectedCallback() { this.render(); }
  render() {
    const label = this.getAttribute('label') || 'Fase';
    const idx = this.getAttribute('phase-index') || '01';
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; margin-bottom: 22px; }
        .phase-header { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
        .phase-num { font-family: 'Share Tech Mono', monospace; font-size: 10px; color: #ff1a6c; letter-spacing: 2px; }
        .phase-label { font-family: 'Bebas Neue', sans-serif; font-size: 13px; letter-spacing: 3px; color: #8888aa; text-transform: uppercase; flex: 1; }
        .phase-line { flex: 1; height: 1px; background: linear-gradient(to right, #252535, transparent); }
      </style>
      <div class="phase-header">
        <span class="phase-num">F${idx}</span>
        <span class="phase-label">${label}</span>
        <span class="phase-line"></span>
      </div>
      <div><slot></slot></div>
    `;
  }
}
customElements.define('phase-group', PhaseGroup);

// SkillGrid
class SkillGrid extends HTMLElement {
  constructor() { super(); this.attachShadow({ mode: 'open' }); }
  connectedCallback() { this.render(); }
  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }
        .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3px; }
      </style>
      <div class="grid"><slot></slot></div>
    `;
  }
}
customElements.define('skill-grid', SkillGrid);

// TopicCube
class TopicCube extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._onClick = this._onClick.bind(this);
  }
  connectedCallback() {
    this.render();
    this.shadowRoot.querySelector('.cube')?.addEventListener('click', this._onClick);
  }
  _onClick() {
    const id = this.getAttribute('topic-id');
    if (id) document.dispatchEvent(new CustomEvent('topic-select', { detail: { id } }));
  }
  render() {
    const label = this.getAttribute('label') || '';
    const icon = this.getAttribute('icon') || '▪';
    const state = this.getAttribute('state') || 'default';

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }
        .cube {
          aspect-ratio: 1;
          background: #14141f;
          border: 1px solid #252535;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          cursor: pointer; transition: .12s ease; border-radius: 4px;
        }
        .cube:hover { border-color: #6366f1; background: #1a1a28; transform: scale(1.05); }
        :host([state="active"]) .cube { border-color: #ff1a6c; background: #1a0f18; }
        .icon { font-size: 20px; color: #6366f1; margin-bottom: 6px; }
        .label { font-family: 'Share Tech Mono', monospace; font-size: 9px; color: #8888aa; text-align: center; text-transform: uppercase; }
      </style>
      <div class="cube">
        <div class="icon">${icon}</div>
        <div class="label">${label}</div>
      </div>
    `;
  }
}
customElements.define('topic-cube', TopicCube);

// ====================== MAIN LOGIC ======================
let activeTopicId = null;
const slideState = {};

function renderSidebar() {
  const container = document.getElementById('sidebar-body');
  container.innerHTML = '';

  COURSE.phases.forEach((phase, i) => {
    const phaseEl = document.createElement('phase-group');
    phaseEl.setAttribute('label', phase.label);
    phaseEl.setAttribute('phase-index', String(i + 1).padStart(2, '0'));

    const grid = document.createElement('skill-grid');
    phase.topics.forEach(topic => {
      const cube = document.createElement('topic-cube');
      cube.setAttribute('label', topic.label);
      cube.setAttribute('icon', topic.icon);
      cube.setAttribute('topic-id', topic.id);
      grid.appendChild(cube);
    });

    phaseEl.appendChild(grid);
    container.appendChild(phaseEl);
  });
}

function setActiveCube(id) {
  document.querySelectorAll('topic-cube').forEach(c => c.setAttribute('state', 'default'));
  document.querySelectorAll(`topic-cube[topic-id="${id}"]`).forEach(c => c.setAttribute('state', 'active'));
}

function setBreadcrumb(phase, topic) {
  document.getElementById('breadcrumb').innerHTML = `
    <span>DEVPATH</span>
    <span class="sep">//</span>
    <span>${phase}</span>
    <span class="sep">//</span>
    <span class="current">${topic}</span>
  `;
}

// Simple renderTopic (para que funcione)
function renderTopic(topic) {
  const main = document.getElementById('main-body');
  main.innerHTML = `
    <div class="topic-view" style="padding: 40px 20px; text-align: center;">
      <h1 style="font-size: 42px; margin-bottom: 20px; color: #ff1a6c;">${topic.label}</h1>
      <p style="color: #8888aa; font-size: 18px;">Tema seleccionado correctamente</p>
      <p style="margin-top: 30px; color: #55556a; font-family: monospace;">
        ID: ${topic.id}<br>
        Fase: ${topic.phase}
      </p>
    </div>
  `;
}

// Event Listener
document.addEventListener('topic-select', (e) => {
  const { id } = e.detail;
  const topic = topicMap[id];
  if (!topic) return;

  setActiveCube(id);
  setBreadcrumb(topic.phase, topic.label);
  renderTopic(topic);
});

// Init
renderSidebar();