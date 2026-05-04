import './components.js';
import { renderSidebar, setActiveCube, setBreadcrumb, renderTopic } from './app.js';
import { topicMap } from './data.js';

/* ══════════════════════════════════════════
   EVENT LISTENER — topic-select
══════════════════════════════════════════ */
document.addEventListener('topic-select', (e) => {
  const { id } = e.detail;
  const topic = topicMap[id];
  if (!topic) return;

  setActiveCube(id);
  setBreadcrumb(topic.phase, topic.label);
  renderTopic(topic);
});

/* ══════════════════════════════════════════
   INIT
══════════════════════════════════════════ */
renderSidebar();