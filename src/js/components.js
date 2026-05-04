/* ─────────────────────────────────────────
   COMPONENT: <phase-group>
   Muestra una fase con su título y el grid
   de temas debajo
───────────────────────────────────────── */
class PhaseGroup extends HTMLElement {
  static get observedAttributes() { return ['label', 'phase-index']; }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() { this.render(); }
  attributeChangedCallback() { this.render(); }

  render() {
    const label = this.getAttribute('label') || 'Fase';
    const idx   = this.getAttribute('phase-index') || '01';

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; margin-bottom: 22px; }

        .phase-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 10px;
          padding: 0 2px;
        }

        .phase-num {
          font-family: 'Share Tech Mono', monospace;
          font-size: 10px;
          color: #ff1a6c;
          letter-spacing: 2px;
          min-width: 28px;
        }

        .phase-label {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 13px;
          letter-spacing: 3px;
          color: #8888aa;
          text-transform: uppercase;
          flex: 1;
        }

        .phase-line {
          flex: 1;
          height: 1px;
          background: linear-gradient(to right, #252535, transparent);
        }

        .phase-content {
          padding-left: 4px;
        }
      </style>
      <div class="phase-header">
        <span class="phase-num">F${idx}</span>
        <span class="phase-label">${label}</span>
        <span class="phase-line"></span>
      </div>
      <div class="phase-content">
        <slot></slot>
      </div>
    `;
  }
}
customElements.define('phase-group', PhaseGroup);


/* ─────────────────────────────────────────
   COMPONENT: <skill-grid>
   Grid de cubos estilo Street Fighter
───────────────────────────────────────── */
class SkillGrid extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() { this.render(); }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }

        .grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 3px;
        }
      </style>
      <div class="grid">
        <slot></slot>
      </div>
    `;
  }
}
customElements.define('skill-grid', SkillGrid);


/* ─────────────────────────────────────────
   COMPONENT: <topic-cube>
   Cubo individual del selector
───────────────────────────────────────── */
class TopicCube extends HTMLElement {
  static get observedAttributes() {
    return ['label', 'icon', 'topic-id', 'state', 'span'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._onClick = this._onClick.bind(this);
  }

  connectedCallback() {
    this.render();
    this.shadowRoot.querySelector('.cube')?.addEventListener('click', this._onClick);
  }

  disconnectedCallback() {
    this.shadowRoot.querySelector('.cube')?.removeEventListener('click', this._onClick);
  }

  attributeChangedCallback() {
    this.render();
    this.shadowRoot.querySelector('.cube')?.addEventListener('click', this._onClick);
  }

  _onClick() {
    const id = this.getAttribute('topic-id');
    if (!id) return;
    document.dispatchEvent(new CustomEvent('topic-select', { detail: { id } }));
  }

  render() {
    const label   = this.getAttribute('label') || '';
    const icon    = this.getAttribute('icon')  || '▪';
    const state   = this.getAttribute('state') || 'default'; // default | active | locked
    const span    = parseInt(this.getAttribute('span') || '1', 10);

    this.shadowRoot.innerHTML = `
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Bebas+Neue&display=swap');

        :host { display: block; grid-column: span ${span}; }

        .cube {
          position: relative;
          aspect-ratio: 1;
          background: #14141f;
          border: 1px solid #252535;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          user-select: none;
          overflow: hidden;
          transition: .12s cubic-bezier(.4,0,.2,1);
          min-height: ${span === 2 ? '90px' : '58px'};
        }

        .cube::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(99,102,241,.06) 0%, transparent 60%);
          opacity: 0;
          transition: opacity .12s;
        }

        .cube:hover {
          border-color: #6366f1;
          box-shadow: 0 0 12px rgba(99,102,241,.3), inset 0 0 8px rgba(99,102,241,.05);
          background: #1a1a28;
          z-index: 2;
          transform: scale(1.04);
        }

        .cube:hover::before { opacity: 1; }

        .cube:active { transform: scale(.97); }

        /* ACTIVE STATE */
        :host([state="active"]) .cube {
          border-color: #ff1a6c;
          background: #1a0f18;
          box-shadow: 0 0 16px rgba(255,26,108,.35), inset 0 0 10px rgba(255,26,108,.08);
        }

        :host([state="active"]) .cube::after {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: #ff1a6c;
        }

        :host([state="active"]) .icon { color: #ff1a6c; }
        :host([state="active"]) .label { color: #eeeef5; }

        /* LOCKED STATE */
        :host([state="locked"]) .cube {
          opacity: .35;
          cursor: not-allowed;
          filter: grayscale(.8);
        }

        :host([state="locked"]) .cube:hover {
          transform: none;
          border-color: #252535;
          box-shadow: none;
          background: #14141f;
        }

        /* CORNER ACCENT */
        .cube::after {
          content: '';
          position: absolute;
          bottom: 0; right: 0;
          width: 8px; height: 8px;
          background: transparent;
          border-bottom: 1px solid #35354a;
          border-right: 1px solid #35354a;
          transition: border-color .12s;
        }

        :host([state="active"]) .cube::after {
          border-color: #ff1a6c;
        }

        .cube:hover::after { border-color: #6366f1; }

        .icon {
          font-size: ${span === 2 ? '22px' : '16px'};
          line-height: 1;
          color: #6366f1;
          transition: color .12s;
          margin-bottom: 4px;
        }

        .label {
          font-family: 'Share Tech Mono', monospace;
          font-size: ${span === 2 ? '9px' : '8px'};
          text-align: center;
          color: #8888aa;
          letter-spacing: .5px;
          padding: 0 4px;
          text-transform: uppercase;
          line-height: 1.2;
          transition: color .12s;
          word-break: break-word;
        }

        :host([state="active"]) .label { color: #eeeef5; }
        .cube:hover .label { color: #eeeef5; }
        .cube:hover .icon  { color: #a5b4fc; }

        /* Scanline blink on active */
        @keyframes blink {
          0%,100% { opacity: 1; }
          50%      { opacity: .6; }
        }
        :host([state="active"]) .icon {
          animation: blink 2s ease-in-out infinite;
        }
      </style>
      <div class="cube" part="cube">
        <div class="icon">${icon}</div>
        <div class="label">${label}</div>
      </div>
    `;
  }
}
customElements.define('topic-cube', TopicCube);