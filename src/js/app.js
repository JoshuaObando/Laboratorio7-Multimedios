/* ══════════════════════════════════════════
   SIDEBAR RENDERING
══════════════════════════════════════════ */
import { COURSE, topicMap } from './data.js';

export function renderSidebar() {
  const container = document.getElementById('sidebar-body');
  container.innerHTML = '';

  COURSE.phases.forEach((phase, phaseIdx) => {
    const phaseEl = document.createElement('phase-group');
    phaseEl.setAttribute('label', phase.label);
    phaseEl.setAttribute('phase-index', String(phaseIdx + 1).padStart(2, '0'));

    const gridEl = document.createElement('skill-grid');

    phase.topics.forEach(topic => {
      const cube = document.createElement('topic-cube');
      cube.setAttribute('label', topic.label);
      cube.setAttribute('icon', topic.icon);
      cube.setAttribute('topic-id', topic.id);
      cube.setAttribute('state', 'default');
      gridEl.appendChild(cube);
    });

    phaseEl.appendChild(gridEl);
    container.appendChild(phaseEl);
  });
}

/* ══════════════════════════════════════════
   ACTIVE STATE MANAGEMENT
══════════════════════════════════════════ */
let activeTopicId = null;

export function setActiveCube(id) {
  // Reset all
  document.querySelectorAll('topic-cube').forEach(cube => {
    cube.setAttribute('state', 'default');
  });
  // Set active
  document.querySelectorAll(`topic-cube[topic-id="${id}"]`).forEach(cube => {
    cube.setAttribute('state', 'active');
  });
  activeTopicId = id;
}

/* ══════════════════════════════════════════
   BREADCRUMB
══════════════════════════════════════════ */
export function setBreadcrumb(phase, topic) {
  document.getElementById('breadcrumb').innerHTML = `
    <span>DEVPATH</span>
    <span class="sep">//</span>
    <span>${phase}</span>
    <span class="sep">//</span>
    <span class="current">${topic}</span>
  `;
}

/* ══════════════════════════════════════════
   TOPIC RENDERER
══════════════════════════════════════════ */
/* ══════════════════════════════════════════
   SLIDES STATE
══════════════════════════════════════════ */
const slideState = {}; // topicId -> currentSlideIndex

export function renderSlideViewer(topic, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const idx = slideState[topic.id] || 0;
  const slide = topic.slides[idx];
  const total = topic.slides.length;

  const dots = topic.slides.map((s, i) => `
    <div class="slide-dot ${i === idx ? 'active' : ''}" 
         onclick="goToSlide('${topic.id}', ${i}, '${containerId}')"
         title="${s.title}">${i + 1}</div>
  `).join('');

  container.innerHTML = `
    <div class="slides-nav">
      ${dots}
      <div class="slide-nav-arrows">
        <button class="slide-arrow" 
          onclick="goToSlide('${topic.id}', ${idx - 1}, '${containerId}')"
          ${idx === 0 ? 'disabled' : ''}>← PREV</button>
        <span class="slide-counter"><span>${idx + 1}</span> / ${total}</span>
        <button class="slide-arrow"
          onclick="goToSlide('${topic.id}', ${idx + 1}, '${containerId}')"
          ${idx === total - 1 ? 'disabled' : ''}>NEXT →</button>
      </div>
    </div>
    <div class="slide-card ${slide.type === 'cover' ? 'cover-slide' : ''}">
      <div class="slide-card-title">${slide.title}</div>
      <div class="slide-card-body">${slide.body}</div>
    </div>
  `;
}

export function goToSlide(topicId, idx, containerId) {
  const topic = topicMap[topicId];
  if (!topic || !topic.slides) return;
  const clamped = Math.max(0, Math.min(idx, topic.slides.length - 1));
  slideState[topicId] = clamped;
  renderSlideViewer(topic, containerId);
}

export function renderTopic(topic) {
  const hasChapters = topic.chapters && topic.chapters.length > 0;
  const hasSlides   = topic.slides && topic.slides.length > 0;
  const hasVideo    = !!topic.videoUrl;
  const main = document.getElementById('main-body');

  /* ── Build chapters HTML ── */
  let chaptersHTML = '';
  if (hasChapters) {
    chaptersHTML = `
      <div>
        <div class="section-label">Capítulos</div>
        <div class="chapters-list">
          ${topic.chapters.map((ch, i) => {
            const hasChVideo = !!ch.videoUrl;
            const slideRangeLabel = ch.slideRange
              ? `<span class="chapter-slide-range">Slides ${ch.slideRange[0]}–${ch.slideRange[1]}</span>` : '';
            return `
            <div class="chapter-item" id="${ch.id}">
              <div class="chapter-header" onclick="toggleChapter('${ch.id}')">
                <div class="chapter-num">${String(i + 1).padStart(2, '0')}</div>
                <div class="chapter-info">
                  <div class="chapter-title">${ch.title}</div>
                  <div class="chapter-meta">
                    <span class="hl-count">▪ ${ch.highlights.length} highlights</span>
                    ${slideRangeLabel}
                  </div>
                </div>
                <div class="chapter-toggle">▼</div>
              </div>
              <div class="chapter-body">
                ${hasChVideo ? `
                  <div class="chapter-video-wrap">
                    <iframe src="${ch.videoUrl}" allowfullscreen loading="lazy" title="${ch.title}"></iframe>
                  </div>
                ` : (ch.slideRange ? `
                  <div id="chapter-slides-${ch.id}" style="margin-bottom:12px;"></div>
                ` : '')}
                <div class="chapter-highlights">
                  ${ch.highlights.map(hl => `
                    <div class="chapter-hl">
                      <span class="chapter-hl-time">${hl.time}</span>
                      <span>${hl.title}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  /* ── Main content area ── */
  const mainContentHTML = hasSlides ? `
    <div>
      <div class="section-label">Presentación del tema</div>
      <div id="main-slides-${topic.id}"></div>
    </div>
  ` : (hasVideo ? `
    <div>
      <div class="section-label">Video completo del tema</div>
      <div class="video-embed">
        <iframe src="${topic.videoUrl}" allowfullscreen loading="lazy" title="${topic.videoTitle}"></iframe>
      </div>
    </div>
  ` : `
    <div class="no-video-notice">
      <span class="icon">◫</span>
      <span>El contenido de este tema se presenta en diapositivas interactivas.</span>
    </div>
  `);

  main.innerHTML = `
    <div class="topic-view">

      <!-- HEADER -->
      <div class="topic-header">
        <div class="topic-badge">${topic.phase}</div>
        <h1 class="topic-title">${topic.label.toUpperCase()}</h1>
        <div class="topic-meta">
          ${topic.videoDuration ? `<div>DURACIÓN: <span>${topic.videoDuration}</span></div>` : ''}
          ${hasSlides ? `<div>SLIDES: <span>${topic.slides.length}</span></div>` : ''}
          <div>HIGHLIGHTS: <span>${topic.highlights.length}</span></div>
          ${hasChapters ? `<div>CAPÍTULOS: <span>${topic.chapters.length}</span></div>` : ''}
        </div>
      </div>

      <!-- MAIN CONTENT (video o slides) -->
      ${mainContentHTML}

      <!-- HIGHLIGHTS -->
      <div>
        <div class="section-label">${hasSlides ? 'Índice de slides' : 'Highlights — Momentos clave'}</div>
        <div class="highlights-grid">
          ${topic.highlights.map((hl, hlIdx) => `
            <div class="highlight-card" onclick="${hasSlides ? `jumpToSlide('${topic.id}', ${hlIdx})` : `seekToHighlight('${topic.videoUrl}', '${hl.time}')`}"}>
              <div class="highlight-time">${hasSlides ? '◫' : '⏱'} ${hl.time}</div>
              <div class="highlight-title">${hl.title}</div>
              ${hl.desc ? `<div class="highlight-desc">${hl.desc}</div>` : ''}
            </div>
          `).join('')}
        </div>
      </div>

      <!-- CHAPTERS (if any) -->
      ${chaptersHTML}

    </div>
  `;

  // Animate in
  requestAnimationFrame(() => {
    const view = main.querySelector('.topic-view');
    if (view) view.style.animation = 'fadeSlide .25s ease forwards';
  });

  // Init slides after DOM is painted
  if (hasSlides) {
    requestAnimationFrame(() => {
      if (!(topic.id in slideState)) slideState[topic.id] = 0;
      renderSlideViewer(topic, `main-slides-${topic.id}`);
    });
  }

  // Init chapter slide viewers
  if (hasChapters && hasSlides) {
    requestAnimationFrame(() => {
      topic.chapters.forEach(ch => {
        if (ch.slideRange) {
          const el = document.getElementById(`chapter-slides-${ch.id}`);
          if (el) {
            // Mini slide viewer scoped to the chapter's range
            el.innerHTML = `
              <div style="font-family:var(--mono);font-size:10px;color:var(--text-3);letter-spacing:2px;margin-bottom:8px;">
                SLIDES ${ch.slideRange[0]}–${ch.slideRange[1]} DE ESTE CAPÍTULO
              </div>
              <div id="chapter-sv-${ch.id}"></div>
            `;
            const chapterTopic = {
              ...topic,
              id: `${topic.id}__${ch.id}`,
              slides: topic.slides.slice(ch.slideRange[0] - 1, ch.slideRange[1]),
            };
            if (!(chapterTopic.id in slideState)) slideState[chapterTopic.id] = 0;
            topicMap[chapterTopic.id] = chapterTopic;
            renderSlideViewer(chapterTopic, `chapter-sv-${ch.id}`);
          }
        }
      });
    });
  }
}

export function jumpToSlide(topicId, highlightIdx) {
  const topic = topicMap[topicId];
  if (!topic || !topic.slides) return;
  // Each highlight corresponds to a slide by index
  slideState[topicId] = Math.min(highlightIdx, topic.slides.length - 1);
  renderSlideViewer(topic, `main-slides-${topicId}`);
  // Scroll to slides area
  const el = document.getElementById(`main-slides-${topicId}`);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ══════════════════════════════════════════
   INTERACTIONS
══════════════════════════════════════════ */
export function toggleChapter(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.toggle('open');
}

export function seekToHighlight(baseUrl, time) {
  // Visual feedback only in this demo
  const cards = document.querySelectorAll('.highlight-card');
  cards.forEach(c => c.style.borderColor = '');
}

// Make functions global for onclick
window.toggleChapter = toggleChapter;
window.seekToHighlight = seekToHighlight;
window.goToSlide = goToSlide;
window.jumpToSlide = jumpToSlide;

/* ══════════════════════════════════════════
   ANIMATION KEYFRAME (inject)
══════════════════════════════════════════ */
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeSlide {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);