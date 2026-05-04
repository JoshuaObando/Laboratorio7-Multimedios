/* ══════════════════════════════════════════
   COURSE DATA
══════════════════════════════════════════ */
export const COURSE = {
  title: 'Frontend Developer',
  phases: [
    {
      id: 'phase-1',
      label: 'Fundamentos',
      topics: [
        {
          id: 'terminal',
          icon: '>_',
          label: 'Terminal',
          phase: 'Fundamentos',
          videoUrl: 'https://www.youtube.com/embed/nZ0WLEbYWuA',
          videoDuration: '4h 32min',
          videoTitle: 'Terminal & Línea de Comandos — Curso Completo',
          highlights: [
            { time: '0:00',   title: 'Introducción a la Terminal', desc: 'Qué es la CLI y por qué todo dev la necesita.' },
            { time: '12:45',  title: 'Comandos Básicos de Navegación', desc: 'cd, ls, pwd, mkdir, touch y rm.' },
            { time: '41:20',  title: 'Permisos y chmod', desc: 'Sistema de permisos Unix, lectura/escritura/ejecución.' },
            { time: '1:18:00', title: 'Variables de Entorno', desc: 'PATH, export, y configuración del shell.' },
            { time: '2:05:30', title: 'Scripting Bash', desc: 'Primeros scripts, condicionales y bucles.' },
            { time: '3:10:00', title: 'Procesos y Background Jobs', desc: '&, fg, bg, ps, kill.' },
          ],
          chapters: [
            {
              id: 'ch-terminal-1',
              title: 'Primeros pasos en la Terminal',
              videoUrl: 'https://www.youtube.com/embed/nZ0WLEbYWuA?start=0',
              highlights: [
                { time: '0:00',  title: 'Intro & Setup' },
                { time: '12:45', title: 'Navegación básica' },
              ]
            },
            {
              id: 'ch-terminal-2',
              title: 'Administración del sistema',
              videoUrl: 'https://www.youtube.com/embed/nZ0WLEbYWuA?start=4680',
              highlights: [
                { time: '41:20', title: 'Permisos' },
                { time: '1:18:00', title: 'Variables de Entorno' },
              ]
            },
          ]
        },
        {
          id: 'git',
          icon: '⎇',
          label: 'Git',
          phase: 'Fundamentos',
          videoUrl: 'https://www.youtube.com/embed/3GymExBkKjE',
          videoDuration: '5h 11min',
          videoTitle: 'Git & GitHub — Curso Desde Cero',
          highlights: [
            { time: '0:00',   title: 'Qué es el control de versiones', desc: 'Historia y conceptos clave.' },
            { time: '28:00',  title: 'git init, add y commit', desc: 'El primer repositorio local.' },
            { time: '1:05:00', title: 'Ramas y Merging', desc: 'Branch strategy, merge y resolución de conflictos.' },
            { time: '2:20:00', title: 'GitHub & Remotes', desc: 'push, pull, fetch y colaboración.' },
            { time: '3:40:00', title: 'Rebase y Git Flow', desc: 'Flujos de trabajo profesionales.' },
            { time: '4:50:00', title: 'GitHub Actions Intro', desc: 'CI/CD básico desde la plataforma.' },
          ],
          chapters: null
        },
        {
          id: 'markdown',
          icon: '≡',
          label: 'Markdown',
          phase: 'Fundamentos',
          videoUrl: 'https://www.youtube.com/embed/oxaH9CFpeEE',
          videoDuration: '45min',
          videoTitle: 'Markdown — Guía Completa',
          highlights: [
            { time: '0:00',  title: 'Sintaxis básica', desc: 'Encabezados, listas, negritas.' },
            { time: '15:20', title: 'Links e Imágenes', desc: 'Cómo enlazar recursos.' },
            { time: '28:00', title: 'Tablas y Código', desc: 'Bloques de código y tablas.' },
          ],
          chapters: null
        },
        {
          id: 'vscode',
          icon: '⬡',
          label: 'VS Code',
          phase: 'Fundamentos',
          videoUrl: 'https://www.youtube.com/embed/Bkie2ai8qeA',
          videoDuration: '1h 20min',
          videoTitle: 'VS Code — Setup Profesional',
          highlights: [
            { time: '0:00',  title: 'Instalación & Temas', desc: 'Setup inicial y configuración visual.' },
            { time: '22:00', title: 'Extensiones Imprescindibles', desc: 'Prettier, ESLint, GitLens y más.' },
            { time: '55:00', title: 'Shortcuts de productividad', desc: 'Los atajos que cambian el workflow.' },
          ],
          chapters: null
        },
      ]
    },
    {
      id: 'phase-2',
      label: 'La Web',
      topics: [
        {
          id: 'html',
          icon: '</>',
          label: 'HTML',
          phase: 'La Web',
          videoUrl: 'https://www.youtube.com/embed/kUMe1FH4CHE',
          videoDuration: '6h 53min',
          videoTitle: 'HTML5 — Curso Completo desde Cero',
          highlights: [
            { time: '0:00',    title: 'Estructura básica HTML', desc: '<!DOCTYPE>, head, body, meta tags.' },
            { time: '45:00',   title: 'Etiquetas semánticas', desc: 'header, nav, main, article, section, footer.' },
            { time: '1:50:00', title: 'Formularios', desc: 'input types, labels, validación HTML5.' },
            { time: '3:20:00', title: 'Tablas y Listas', desc: 'Cuándo y cómo usar tablas correctamente.' },
            { time: '4:40:00', title: 'SEO básico con HTML', desc: 'Meta tags, Open Graph y accesibilidad.' },
            { time: '5:55:00', title: 'HTML5 APIs', desc: 'Canvas, Video, Audio y Drag & Drop.' },
          ],
          chapters: [
            {
              id: 'ch-html-1',
              title: 'HTML Estructural',
              videoUrl: 'https://www.youtube.com/embed/kUMe1FH4CHE?start=0',
              highlights: [
                { time: '0:00',  title: 'Estructura básica' },
                { time: '45:00', title: 'Semántica' },
              ]
            },
            {
              id: 'ch-html-2',
              title: 'Formularios & Validación',
              videoUrl: 'https://www.youtube.com/embed/kUMe1FH4CHE?start=6600',
              highlights: [
                { time: '1:50:00', title: 'Inputs y tipos' },
                { time: '2:30:00', title: 'Validación nativa' },
              ]
            },
            {
              id: 'ch-html-3',
              title: 'APIs del navegador',
              videoUrl: 'https://www.youtube.com/embed/kUMe1FH4CHE?start=21300',
              highlights: [
                { time: '5:55:00', title: 'Canvas y multimedia' },
              ]
            },
          ]
        },
        {
          id: 'css',
          icon: '✦',
          label: 'CSS',
          phase: 'La Web',
          videoUrl: 'https://www.youtube.com/embed/wZniZEbPAzk',
          videoDuration: '7h 20min',
          videoTitle: 'CSS3 Moderno — Curso Completo',
          highlights: [
            { time: '0:00',    title: 'Box Model y Display', desc: 'Margin, padding, border y cómo funciona el layout.' },
            { time: '1:10:00', title: 'Flexbox Completo', desc: 'Todos los ejes, alineaciones y propiedades.' },
            { time: '2:45:00', title: 'CSS Grid', desc: 'Grids de 2 dimensiones, template areas.' },
            { time: '4:00:00', title: 'Variables CSS & Custom Props', desc: 'Theming y sistemas de diseño.' },
            { time: '5:10:00', title: 'Animaciones & Transiciones', desc: '@keyframes, transition, transform.' },
            { time: '6:30:00', title: 'Responsive Design', desc: 'Media queries, container queries y mobile-first.' },
          ],
          chapters: [
            {
              id: 'ch-css-1',
              title: 'Layout Moderno',
              videoUrl: 'https://www.youtube.com/embed/wZniZEbPAzk?start=0',
              highlights: [
                { time: '0:00',    title: 'Box Model' },
                { time: '1:10:00', title: 'Flexbox' },
                { time: '2:45:00', title: 'Grid' },
              ]
            },
            {
              id: 'ch-css-2',
              title: 'Animación & Diseño Avanzado',
              videoUrl: 'https://www.youtube.com/embed/wZniZEbPAzk?start=18600',
              highlights: [
                { time: '4:00:00', title: 'CSS Variables' },
                { time: '5:10:00', title: 'Animaciones' },
              ]
            },
          ]
        },
        {
          id: 'responsive',
          icon: '⊡',
          label: 'Responsive',
          phase: 'La Web',
          videoUrl: 'https://www.youtube.com/embed/Wm6CUkswsNw',
          videoDuration: '2h 10min',
          videoTitle: 'Responsive Web Design — Mobile First',
          highlights: [
            { time: '0:00',    title: 'Mobile First Philosophy', desc: 'Por qué pensar primero en móvil.' },
            { time: '35:00',   title: 'Media Queries', desc: 'Breakpoints y estrategias de diseño adaptativo.' },
            { time: '1:15:00', title: 'Imágenes Responsivas', desc: 'srcset, sizes y picture element.' },
          ],
          chapters: null
        },
        {
          id: 'accesibilidad',
          icon: '♿',
          label: 'A11y',
          phase: 'La Web',
          videoUrl: 'https://www.youtube.com/embed/3f31oufqFSM',
          videoDuration: '1h 55min',
          videoTitle: 'Accesibilidad Web — WCAG 2.1',
          highlights: [
            { time: '0:00',    title: 'ARIA y roles', desc: 'aria-label, aria-describedby, roles semánticos.' },
            { time: '40:00',   title: 'Contraste y Color', desc: 'Ratios mínimos y herramientas.' },
            { time: '1:10:00', title: 'Navegación por teclado', desc: 'Focus management y tabindex.' },
          ],
          chapters: null
        },
      ]
    },
    {
      id: 'phase-3',
      label: 'JavaScript',
      topics: [
        {
          id: 'js-fundamentos',
          icon: 'JS',
          label: 'JS Bases',
          phase: 'JavaScript',
          videoUrl: 'https://www.youtube.com/embed/z95GnXXMaLs',
          videoDuration: '8h 41min',
          videoTitle: 'JavaScript desde Cero — Fundamentos 2024',
          highlights: [
            { time: '0:00',    title: 'Variables, Tipos y Operadores', desc: 'let, const, var y los 8 tipos primitivos.' },
            { time: '1:20:00', title: 'Funciones', desc: 'Declaradas, expresadas, arrow functions y closures.' },
            { time: '2:50:00', title: 'Arrays y Objetos', desc: 'Métodos de array, destructuring, spread.' },
            { time: '4:30:00', title: 'Asincronía', desc: 'Callbacks, Promises, async/await.' },
            { time: '6:10:00', title: 'DOM Manipulation', desc: 'querySelector, eventos, classList.' },
            { time: '7:40:00', title: 'Fetch API y AJAX', desc: 'Peticiones HTTP desde el browser.' },
          ],
          chapters: [
            {
              id: 'ch-js-1',
              title: 'JS Core — Sintaxis y Tipos',
              videoUrl: 'https://www.youtube.com/embed/z95GnXXMaLs?start=0',
              highlights: [
                { time: '0:00',    title: 'Variables y Tipos' },
                { time: '1:20:00', title: 'Funciones y Closures' },
              ]
            },
            {
              id: 'ch-js-2',
              title: 'Arrays, Objetos y Desestructuración',
              videoUrl: 'https://www.youtube.com/embed/z95GnXXMaLs?start=10200',
              highlights: [
                { time: '2:50:00', title: 'Arrays y métodos' },
                { time: '3:40:00', title: 'Objetos y spread' },
              ]
            },
            {
              id: 'ch-js-3',
              title: 'Asincronía Profunda',
              videoUrl: 'https://www.youtube.com/embed/z95GnXXMaLs?start=16200',
              highlights: [
                { time: '4:30:00', title: 'Promises' },
                { time: '5:10:00', title: 'Async / Await' },
              ]
            },
            {
              id: 'ch-js-4',
              title: 'DOM & Eventos',
              videoUrl: 'https://www.youtube.com/embed/z95GnXXMaLs?start=21600',
              highlights: [
                { time: '6:10:00', title: 'DOM Manipulation' },
                { time: '7:40:00', title: 'Fetch API' },
              ]
            },
          ]
        },
        {
          id: 'js-avanzado',
          icon: '⚡',
          label: 'JS Avanz.',
          phase: 'JavaScript',
          videoUrl: 'https://www.youtube.com/embed/Nj41aKSdpV8',
          videoDuration: '5h 00min',
          videoTitle: 'JavaScript Avanzado — Patrones y Performance',
          highlights: [
            { time: '0:00',    title: 'Prototype & Herencia', desc: 'Cadena de prototipos, Object.create.' },
            { time: '55:00',   title: 'This y Binding', desc: 'call, apply, bind y arrow functions.' },
            { time: '2:00:00', title: 'Generators & Iterators', desc: 'Protocolo iterable y generadores.' },
            { time: '3:15:00', title: 'Módulos ES6', desc: 'import/export, lazy loading, tree-shaking.' },
            { time: '4:20:00', title: 'Performance & Profiling', desc: 'DevTools, memory leaks, optimización.' },
          ],
          chapters: null
        },
        {
          id: 'js-modulos',
          icon: '◫',
          label: 'Módulos',
          phase: 'JavaScript',
          videoUrl: null,
          videoDuration: null,
          videoTitle: null,
          slides: [
            {
              id: 'slide-1',
              title: 'Javascript (Módulos)',
              subtitle: 'Contenidos',
              type: 'cover',
              body: `
                <ul>
                  <li>Módulos Javascript</li>
                  <li>Importación y exportación de módulos</li>
                  <li>Otros módulos (CSS/JSON/...)</li>
                  <li>Estructura y organización de lógica</li>
                </ul>
                <p class="slide-credit">Inspirado en el bootcamp de <strong>Manz.dev</strong></p>
              `
            },
            {
              id: 'slide-2',
              title: 'Javascript',
              type: 'split',
              body: `
                <p class="slide-intro">En una web, tenemos dos formas de ejecutar Javascript:</p>
                <div class="slide-split">
                  <div class="slide-split-col">
                    <div class="slide-tag-label bad">Script tradicional</div>
                    <pre><code>&lt;script&gt;
  // Javascript tradicional
  const message = "Hola!";
  console.log(message);
&lt;/script&gt;</code></pre>
                    <ul class="slide-notes">
                      <li>🛑 Navegador bloquea la lectura de HTML</li>
                      <li>➡ Navegador atiende al JS inmediatamente</li>
                      <li>✅ Al terminar, continua con HTML</li>
                    </ul>
                  </div>
                  <div class="slide-split-col">
                    <div class="slide-tag-label good">Script módulo</div>
                    <pre><code>&lt;script type="module"&gt;
  // Como módulo Javascript
  const message = "Hola!";
  console.log(message);
&lt;/script&gt;</code></pre>
                    <ul class="slide-notes">
                      <li>⬇ Navegador descarga JS (pero no ejecuta)</li>
                      <li>✅ Navegador continua leyendo el HTML</li>
                      <li>✅ Al terminar todo el HTML, ejecuta el JS</li>
                    </ul>
                  </div>
                </div>
                <p class="slide-note-footer">Ya no es necesario usar <code>DOMContentLoaded</code> ni poner el <code>&lt;script&gt;</code> antes del <code>&lt;/body&gt;</code>.</p>
              `
            },
            {
              id: 'slide-3',
              title: '¿Qué es un módulo?',
              type: 'normal',
              body: `
                <ul>
                  <li>Históricamente, Javascript no se podía separar en varios archivos</li>
                  <li>Los módulos solucionan este problema desde 2015 → <strong>Módulos ESM</strong></li>
                </ul>
                <div class="slide-evolution">
                  <div class="evo-step">
                    <div class="evo-icon">📄</div>
                    <div class="evo-label">FUNCIONES</div>
                  </div>
                  <div class="evo-arrow">→</div>
                  <div class="evo-step">
                    <div class="evo-icon">🏛</div>
                    <div class="evo-label">CLASES</div>
                  </div>
                  <div class="evo-arrow">→</div>
                  <div class="evo-step multi">
                    <div class="evo-files">
                      <span class="evo-file">JS</span><span class="evo-file">JS</span>
                      <span class="evo-file">JS</span><span class="evo-file">JS</span>
                    </div>
                    <div class="evo-label">FICHEROS (MÓDULOS)</div>
                  </div>
                </div>
              `
            },
            {
              id: 'slide-4',
              title: 'Módulos ESM',
              type: 'code',
              body: `
                <p class="slide-intro">¿Cómo se usan los módulos Javascript? (ESM)</p>
                <pre><code>// Importaciones
import { data } from "./file.js";

// Exportaciones
export const LIFE_UNIVERSE_ANSWER = 42;
export class Human { /* ... */ }
export const method = () => {
  /* ... */
}</code></pre>
              `
            },
            {
              id: 'slide-5',
              title: 'Importar un módulo',
              type: 'split',
              body: `
                <p class="slide-intro">Siempre en la parte superior del archivo <code>.js</code> (o <code>&lt;script&gt;</code>)</p>
                <div class="slide-example bad-example">
                  <div class="slide-tag-label bad">❌ No funciona</div>
                  <pre><code>&lt;script&gt;
  import { LIFE_UNIVERSE_ANSWER } from "./module.js";
&lt;/script&gt;</code></pre>
                  <p class="error-msg">ERROR: Uncaught SyntaxError: Cannot use import statement outside a module</p>
                </div>
                <div class="slide-example good-example">
                  <div class="slide-tag-label good">✅ Funciona</div>
                  <pre><code>&lt;script type="module"&gt;
  import { LIFE_UNIVERSE_ANSWER } from "./module.js";
&lt;/script&gt;</code></pre>
                </div>
              `
            },
            {
              id: 'slide-6',
              title: 'Más opciones de importación',
              type: 'code',
              body: `
                <pre><code>// Importamos y renombramos
import { LIFE_UNIVERSE_ANSWER as lifeAnswer } from "./module.js";

// Importamos varios elementos
import { one, two, three } from "./module.js";

// Importamos en un "namespace"
import * as data from "./file.js";

/* Equivale a... */
const data = {
  one: /* ... */,
  two: /* ... */,
}</code></pre>
              `
            },
            {
              id: 'slide-7',
              title: 'Importaciones por defecto',
              type: 'split',
              body: `
                <ul>
                  <li>El nombre se elige en el <code>import</code>. Puede ser cualquier nombre.</li>
                  <li>Pueden parecer cómodas, pero están ligeramente mal vistas (menos intuitivas).</li>
                  <li>Úsalas sólo si las importaciones nombradas no te sirven</li>
                </ul>
                <div class="slide-split">
                  <div class="slide-split-col">
                    <div class="slide-tag-label neutral">Import</div>
                    <pre><code>import Data from "./module.js";

// Data = () => 42;</code></pre>
                  </div>
                  <div class="slide-split-col">
                    <div class="slide-tag-label neutral">Export</div>
                    <pre><code>// export default 42;

export default () => {
  /* ... */
  return 42;
}

export const HELLO = () => "Hello world";</code></pre>
                  </div>
                </div>
              `
            },
            {
              id: 'slide-8',
              title: 'Ruta de los módulos',
              type: 'code',
              body: `
                <ul>
                  <li>Siempre deben empezar por <code>.</code> o por <code>/</code></li>
                  <li>Rutas relativas → empiezan por <code>./</code> o <code>../</code></li>
                  <li>Rutas absolutas → empiezan por <code>/</code></li>
                  <li>También puede indicarse una URL/CDN comenzando por <code>http</code></li>
                </ul>
                <pre><code>import { element } from "./module.js";                  // Ruta actual
import { element } from "../module.js";                 // Ruta anterior
import { element } from "/module.js";                   // Ruta raíz
import { element } from "https://alons.dev/module.js";  // Ruta absoluta
import { element } from "package";                      // Bare imports
import { element } from "node:module";                  // Backend (NodeJS)</code></pre>
              `
            },
            {
              id: 'slide-9',
              title: 'Uso de CDN',
              type: 'code',
              body: `
                <ul>
                  <li><strong>unpkg</strong> — trae un paquete o librería de NPM</li>
                  <li><strong>JSDelivr</strong> — open source, de NPM también</li>
                  <li><strong>CDNjs</strong> — de Cloudflare</li>
                  <li>⚠ Cuidado al usar desde URL de terceros → Dependencia de esa web</li>
                </ul>
                <pre><code>import { Howl } from "https://unpkg.com/howler?module";

import { Howl } from "https://cdn.jsdelivr.net/npm/howler@2.2.4/+esm";

import { Howl } from "https://cdnjs.cloudflare.com/ajax/libs/howler/2.2.4/howler.min.js";</code></pre>
              `
            },
            {
              id: 'slide-10',
              title: 'Bare imports',
              type: 'normal',
              body: `
                <p class="slide-intro">Importaciones "desnudas" — no son estándar (fueron un invento de NodeJS)</p>
                <pre><code>// Busca el paquete en la carpeta node_modules/
import { Howl } from "howler";</code></pre>
                <div class="slide-pros-cons">
                  <div class="pros-cons-col">
                    <div class="pc-label good">✅ Ventajas</div>
                    <ul><li>Cómodo de escribir</li></ul>
                  </div>
                  <div class="pros-cons-col">
                    <div class="pc-label bad">❌ Desventajas</div>
                    <ul>
                      <li>Depende de NodeJS</li>
                      <li>No funciona en browsers directamente (salvo transpilador)</li>
                    </ul>
                  </div>
                </div>
              `
            },
            {
              id: 'slide-11',
              title: 'Import Maps',
              type: 'split',
              body: `
                <div class="slide-split">
                  <div class="slide-split-col">
                    <p>Usando <code>import { element } from "package"</code>:</p>
                    <ul>
                      <li>Si usas Node, busca en <code>node_modules/</code></li>
                      <li><strong>Import Maps</strong> sirven como índices</li>
                      <li>Redireccionan a ficheros, URL/CDN, carpetas o alias</li>
                    </ul>
                  </div>
                  <div class="slide-split-col">
                    <pre><code>&lt;script type="importmap"&gt;
  {
    "imports": {
      "package": "/node_modules/package_folder/index.js",
      "other": "https://unpkg.com/package-name/index.js",
      "folder/": "https://unpkg.com/package-name/",
      "./rename.js": "https://unpkg.com/pkg/index.js"
    }
  }
&lt;/script&gt;</code></pre>
                  </div>
                </div>
              `
            },
            {
              id: 'slide-12',
              title: 'Barrels',
              type: 'code',
              body: `
                <p class="slide-intro">Un barrel es un fichero <code>index.js</code> que re-exporta todo lo de una carpeta, simplificando las importaciones.</p>
                <div class="slide-split">
                  <div class="slide-split-col">
                    <div class="slide-tag-label bad">❌ Sin barrel</div>
                    <pre><code>import { A } from "./components/A.js";
import { B } from "./components/B.js";
import { C } from "./components/C.js";</code></pre>
                  </div>
                  <div class="slide-split-col">
                    <div class="slide-tag-label good">✅ Con barrel (index.js)</div>
                    <pre><code>// components/index.js
export { A } from "./A.js";
export { B } from "./B.js";
export { C } from "./C.js";

// main.js
import { A, B, C } from "./components";</code></pre>
                  </div>
                </div>
              `
            },
            {
              id: 'slide-13',
              title: 'Import estáticos vs dinámicos',
              type: 'split',
              body: `
                <div class="slide-split">
                  <div class="slide-split-col">
                    <div class="slide-tag-label neutral">Estático (top-level)</div>
                    <pre><code>import { data } from "./module.js";

// Se carga siempre al inicio
// Síncrono en apariencia
// Tree-shaking friendly</code></pre>
                  </div>
                  <div class="slide-split-col">
                    <div class="slide-tag-label neutral">Dinámico (lazy)</div>
                    <pre><code>// Se puede usar en cualquier parte
const { data } = await import("./module.js");

// Carga bajo demanda
// Retorna una Promise
// Útil para code splitting</code></pre>
                  </div>
                </div>
              `
            },
            {
              id: 'slide-14',
              title: '¡No sólo módulos Javascript!',
              type: 'normal',
              body: `
                <p class="slide-intro">Los módulos también permiten importar CSS, JSON, Workers y más.</p>
                <div class="slide-split">
                  <div class="slide-split-col">
                    <div class="slide-tag-label neutral">CSS Modules</div>
                    <pre><code>&lt;link rel="stylesheet"
      href="styles.css"&gt;

// En CSS (scoped)
import styles from "./styles.css"
  with { type: "css" };</code></pre>
                  </div>
                  <div class="slide-split-col">
                    <div class="slide-tag-label neutral">JSON Modules</div>
                    <pre><code>import data from "./data.json"
  with { type: "json" };

// Workers
import worker from "./worker.js"
  with { type: "worker" };</code></pre>
                  </div>
                </div>
              `
            },
            {
              id: 'slide-15',
              title: 'Patrón "nomodule"',
              type: 'code',
              body: `
                <p class="slide-intro">Técnica para servir código moderno a navegadores que lo soporten, y código legacy a los que no.</p>
                <pre><code>&lt;!-- Navegadores modernos → ejecutan este --&gt;
&lt;script type="module" src="./modern.js"&gt;&lt;/script&gt;

&lt;!-- Navegadores legacy → ejecutan este (ignoran type="module") --&gt;
&lt;script nomodule src="./legacy.js"&gt;&lt;/script&gt;

&lt;!--
  Un navegador moderno ejecutará SÓLO modern.js
  Un navegador antiguo ejecutará SÓLO legacy.js
--&gt;</code></pre>
              `
            },
            {
              id: 'slide-16',
              title: 'Módulo como gestor de estados',
              type: 'code',
              body: `
                <p class="slide-intro">Los módulos tienen estado propio. Un módulo cargado dos veces devuelve la misma instancia (Singleton nativo).</p>
                <div class="slide-split">
                  <div class="slide-split-col">
                    <div class="slide-tag-label neutral">state.js</div>
                    <pre><code>let count = 0;

export const getCount = () => count;
export const increment = () => count++;
export const decrement = () => count--;</code></pre>
                  </div>
                  <div class="slide-split-col">
                    <div class="slide-tag-label neutral">main.js</div>
                    <pre><code>import { increment, getCount }
  from "./state.js";

increment();
increment();
console.log(getCount()); // 2</code></pre>
                  </div>
                </div>
              `
            },
            {
              id: 'slide-17',
              title: 'Módulos como bus de eventos',
              type: 'code',
              body: `
                <p class="slide-intro">Patrón muy útil para comunicar partes de la aplicación sin acoplarlas.</p>
                <div class="slide-split">
                  <div class="slide-split-col">
                    <div class="slide-tag-label neutral">events.js</div>
                    <pre><code>const bus = new EventTarget();

export const emit = (type, detail) =>
  bus.dispatchEvent(new CustomEvent(type, { detail }));

export const on = (type, fn) =>
  bus.addEventListener(type, fn);</code></pre>
                  </div>
                  <div class="slide-split-col">
                    <div class="slide-tag-label neutral">app.js</div>
                    <pre><code>import { emit, on } from "./events.js";

on("user:login", (e) => {
  console.log("Logged in:", e.detail);
});

emit("user:login", { name: "Manz" });</code></pre>
                  </div>
                </div>
              `
            },
            {
              id: 'slide-18',
              title: 'Estructura de carpetas',
              type: 'normal',
              body: `
                <p class="slide-intro">Una estructura recomendada para organizar módulos en proyectos reales:</p>
                <div class="file-tree">
                  <div class="ft-line"><span class="ft-dir">src/</span></div>
                  <div class="ft-line ft-indent1"><span class="ft-dir">components/</span> <span class="ft-comment">— Web Components o UI</span></div>
                  <div class="ft-line ft-indent2"><span class="ft-file">Button.js</span></div>
                  <div class="ft-line ft-indent2"><span class="ft-file">index.js</span> <span class="ft-comment">— barrel</span></div>
                  <div class="ft-line ft-indent1"><span class="ft-dir">services/</span> <span class="ft-comment">— Lógica de negocio</span></div>
                  <div class="ft-line ft-indent2"><span class="ft-file">auth.js</span></div>
                  <div class="ft-line ft-indent2"><span class="ft-file">api.js</span></div>
                  <div class="ft-line ft-indent1"><span class="ft-dir">utils/</span> <span class="ft-comment">— Funciones puras reutilizables</span></div>
                  <div class="ft-line ft-indent2"><span class="ft-file">format.js</span></div>
                  <div class="ft-line ft-indent1"><span class="ft-dir">store/</span> <span class="ft-comment">— Estado global (patrón módulo)</span></div>
                  <div class="ft-line ft-indent2"><span class="ft-file">state.js</span></div>
                  <div class="ft-line ft-indent1"><span class="ft-file">main.js</span> <span class="ft-comment">— Entry point</span></div>
                </div>
              `
            },
          ],
          highlights: [
            { time: 'Slide 1',  title: 'Introducción & Contenidos',              desc: 'Portada del tema y lista de contenidos.' },
            { time: 'Slide 2',  title: 'Script vs Script type=module',           desc: 'Diferencia de comportamiento en el navegador.' },
            { time: 'Slide 3',  title: '¿Qué es un módulo?',                     desc: 'Evolución: funciones → clases → ficheros (módulos).' },
            { time: 'Slide 4',  title: 'Módulos ESM — Sintaxis básica',          desc: 'import y export, la forma estándar.' },
            { time: 'Slide 5',  title: 'Importar un módulo',                     desc: 'Por qué se necesita type="module".' },
            { time: 'Slide 6',  title: 'Más opciones de importación',            desc: 'Alias, múltiples imports y namespace (import *).' },
            { time: 'Slide 7',  title: 'Importaciones por defecto',              desc: 'export default y cuándo (no) usarlas.' },
            { time: 'Slide 8',  title: 'Ruta de los módulos',                    desc: 'Relativas, absolutas, URL/CDN y bare imports.' },
            { time: 'Slide 9',  title: 'Uso de CDN',                             desc: 'unpkg, JSDelivr, CDNjs y advertencias.' },
            { time: 'Slide 10', title: 'Bare imports',                           desc: 'Ventajas, desventajas y dependencia de Node.' },
            { time: 'Slide 11', title: 'Import Maps',                            desc: 'Índices para resolver bare imports en el browser.' },
            { time: 'Slide 12', title: 'Barrels',                                desc: 'Ficheros index.js que re-exportan un directorio.' },
            { time: 'Slide 13', title: 'Import estático vs dinámico',            desc: 'Lazy loading y code splitting con import().' },
            { time: 'Slide 14', title: '¡No sólo JS! CSS/JSON/Workers',         desc: 'Import assertions para otros tipos de módulos.' },
            { time: 'Slide 15', title: 'Patrón nomodule',                        desc: 'Compatibilidad: código moderno + fallback legacy.' },
            { time: 'Slide 16', title: 'Módulo como gestor de estados',          desc: 'Singleton nativo: el módulo mantiene su estado.' },
            { time: 'Slide 17', title: 'Módulos como bus de eventos',            desc: 'Comunicación desacoplada entre módulos.' },
            { time: 'Slide 18', title: 'Estructura de carpetas recomendada',     desc: 'components/, services/, utils/, store/' },
          ],
          chapters: [
            {
              id: 'ch-mod-1',
              title: 'Módulos Javascript — ¿Qué son y cómo funcionan?',
              videoUrl: null,
              slideRange: [1, 4],
              highlights: [
                { time: 'Slide 1', title: 'Intro & Contenidos' },
                { time: 'Slide 2', title: 'Script vs Module' },
                { time: 'Slide 3', title: 'Qué es un módulo' },
                { time: 'Slide 4', title: 'Sintaxis ESM básica' },
              ]
            },
            {
              id: 'ch-mod-2',
              title: 'Importación y exportación de módulos',
              videoUrl: null,
              slideRange: [5, 8],
              highlights: [
                { time: 'Slide 5', title: 'Importar un módulo' },
                { time: 'Slide 6', title: 'Opciones de importación' },
                { time: 'Slide 7', title: 'Importaciones por defecto' },
                { time: 'Slide 8', title: 'Rutas de módulos' },
              ]
            },
            {
              id: 'ch-mod-3',
              title: 'Otros módulos (CSS/JSON/...) y CDN',
              videoUrl: null,
              slideRange: [9, 15],
              highlights: [
                { time: 'Slide 9',  title: 'Uso de CDN' },
                { time: 'Slide 10', title: 'Bare imports' },
                { time: 'Slide 11', title: 'Import Maps' },
                { time: 'Slide 12', title: 'Barrels' },
                { time: 'Slide 13', title: 'Import dinámico' },
                { time: 'Slide 14', title: 'CSS, JSON y Workers' },
                { time: 'Slide 15', title: 'Patrón nomodule' },
              ]
            },
            {
              id: 'ch-mod-4',
              title: 'Estructura y organización de lógica',
              videoUrl: null,
              slideRange: [16, 18],
              highlights: [
                { time: 'Slide 16', title: 'Gestor de estados' },
                { time: 'Slide 17', title: 'Bus de eventos' },
                { time: 'Slide 18', title: 'Estructura de carpetas' },
              ]
            },
          ]
        },
        {
          id: 'typescript',
          icon: 'TS',
          label: 'TypeScript',
          phase: 'JavaScript',
          videoUrl: 'https://www.youtube.com/embed/BwuLxPH8IDs',
          videoDuration: '4h 15min',
          videoTitle: 'TypeScript — Curso Completo',
          highlights: [
            { time: '0:00',    title: 'Tipos Básicos', desc: 'string, number, boolean, any, unknown.' },
            { time: '1:00:00', title: 'Interfaces y Types', desc: 'Diferencias y cuándo usar cada uno.' },
            { time: '2:20:00', title: 'Generics', desc: 'Funciones y componentes tipados flexibles.' },
            { time: '3:30:00', title: 'TS con el DOM', desc: 'Tipado de elementos, eventos y APIs.' },
          ],
          chapters: null
        },
        {
          id: 'testing',
          icon: '✓',
          label: 'Testing',
          phase: 'JavaScript',
          videoUrl: 'https://www.youtube.com/embed/FgnxcUQ5vho',
          videoDuration: '3h 30min',
          videoTitle: 'Testing en JavaScript — Jest & Vitest',
          highlights: [
            { time: '0:00',    title: 'Unit Testing con Jest', desc: 'Configuración, describe, it, expect.' },
            { time: '1:10:00', title: 'Mocking', desc: 'jest.fn(), spies y mocks de módulos.' },
            { time: '2:15:00', title: 'Testing Asíncrono', desc: 'async/await en tests, promesas y timers.' },
          ],
          chapters: null
        },
      ]
    },
    {
      id: 'phase-4',
      label: 'Frameworks',
      topics: [
        {
          id: 'react',
          icon: '⚛',
          label: 'React',
          phase: 'Frameworks',
          videoUrl: 'https://www.youtube.com/embed/7iobxzd_2wY',
          videoDuration: '9h 22min',
          videoTitle: 'React 18 — Curso Completo 2024',
          highlights: [
            { time: '0:00',    title: 'JSX y Componentes', desc: 'La base de React, functional components.' },
            { time: '1:30:00', title: 'Props y State', desc: 'Flujo de datos y useState.' },
            { time: '3:00:00', title: 'Hooks Esenciales', desc: 'useEffect, useContext, useRef, useMemo.' },
            { time: '5:10:00', title: 'React Router v6', desc: 'SPA routing, nested routes, loaders.' },
            { time: '6:50:00', title: 'State Management', desc: 'Context API, Zustand y cuándo usar cada uno.' },
            { time: '8:20:00', title: 'Performance', desc: 'memo, useCallback, code splitting.' },
          ],
          chapters: [
            {
              id: 'ch-react-1',
              title: 'React Fundamentos',
              videoUrl: 'https://www.youtube.com/embed/7iobxzd_2wY?start=0',
              highlights: [
                { time: '0:00',    title: 'JSX y Componentes' },
                { time: '1:30:00', title: 'Props y State' },
              ]
            },
            {
              id: 'ch-react-2',
              title: 'Hooks & Efectos',
              videoUrl: 'https://www.youtube.com/embed/7iobxzd_2wY?start=10800',
              highlights: [
                { time: '3:00:00', title: 'Hooks Esenciales' },
              ]
            },
            {
              id: 'ch-react-3',
              title: 'Routing & State Global',
              videoUrl: 'https://www.youtube.com/embed/7iobxzd_2wY?start=18600',
              highlights: [
                { time: '5:10:00', title: 'React Router' },
                { time: '6:50:00', title: 'State Management' },
              ]
            },
          ]
        },
        {
          id: 'nextjs',
          icon: '▲',
          label: 'Next.js',
          phase: 'Frameworks',
          videoUrl: 'https://www.youtube.com/embed/jMy4pVZMyLM',
          videoDuration: '6h 00min',
          videoTitle: 'Next.js 14 — App Router Completo',
          highlights: [
            { time: '0:00',    title: 'App Router y Server Components', desc: 'La nueva arquitectura de Next.js 13+.' },
            { time: '1:20:00', title: 'Data Fetching', desc: 'fetch en server, cache y revalidación.' },
            { time: '2:50:00', title: 'Server Actions', desc: 'Mutaciones sin API routes.' },
            { time: '4:10:00', title: 'Autenticación', desc: 'NextAuth v5, sesiones y middleware.' },
            { time: '5:20:00', title: 'Deploy en Vercel', desc: 'CI/CD, dominios y variables de entorno.' },
          ],
          chapters: null
        },
        {
          id: 'vue',
          icon: '◈',
          label: 'Vue 3',
          phase: 'Frameworks',
          videoUrl: 'https://www.youtube.com/embed/VeNfHj6MhgA',
          videoDuration: '5h 30min',
          videoTitle: 'Vue 3 — Composition API Completo',
          highlights: [
            { time: '0:00',    title: 'Options API vs Composition API', desc: 'Diferencias y por qué usar Composition API.' },
            { time: '1:10:00', title: 'ref, reactive y computed', desc: 'Reactividad en Vue 3.' },
            { time: '2:30:00', title: 'Vue Router 4', desc: 'Navegación y guards.' },
            { time: '3:50:00', title: 'Pinia', desc: 'State management moderno para Vue.' },
          ],
          chapters: null
        },
        {
          id: 'astro',
          icon: '✦',
          label: 'Astro',
          phase: 'Frameworks',
          videoUrl: 'https://www.youtube.com/embed/RB5tR_nqUEw',
          videoDuration: '3h 45min',
          videoTitle: 'Astro 4 — El Meta-Framework del Futuro',
          highlights: [
            { time: '0:00',    title: 'Islands Architecture', desc: 'Qué hace único a Astro.' },
            { time: '50:00',   title: 'Componentes .astro', desc: 'Sintaxis, props y slots.' },
            { time: '1:50:00', title: 'Content Collections', desc: 'Markdown tipado y blogs.' },
            { time: '2:50:00', title: 'Integraciones', desc: 'React, Vue, Tailwind en Astro.' },
          ],
          chapters: null
        },
      ]
    }
  ]
};

/* ══════════════════════════════════════════
   TOPIC MAP (id → topic object)
══════════════════════════════════════════ */
const topicMap = {};
COURSE.phases.forEach(phase => {
  phase.topics.forEach(topic => {
    topicMap[topic.id] = topic;
  });
});

export { topicMap };