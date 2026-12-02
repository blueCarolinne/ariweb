/* =========================================================================
   AURORA — motor del sitio (menú, idioma, tema y páginas).
   Normalmente NO necesitas editar este archivo: el contenido vive en content.js
   ========================================================================= */
{
const A = window.AURORA;
const body = document.body;
const base = body.dataset.base || '';
const page = body.dataset.page || 'home';
/* Direcciones de cada página. En el sitio publicado (Jekyll) se usan URLs en español:
   auroraresearch.cl/personas/, /investigacion/, /proyectos/<id>/ ... */
const pretty = body.dataset.urls === 'pretty';
const ROUTES = {
  home:     ['', 'index.html'],
  about:    ['acerca/', 'about.html'],
  research: ['investigacion/', 'research.html'],
  learn:    ['aprende/', 'learn.html'],
  people:   ['personas/', 'people.html'],
  notes:    ['bitacora/', 'lab-notes.html'],
  pubs:     ['publicaciones/', 'publications.html'],
  join:     ['sumate/', 'join.html'],
  contact:  ['contacto/', 'contact.html']
};
const U = (key, id) => {
  if (key === 'project') return base + (pretty ? `proyectos/${id}/` : `projects/${id}.html`);
  if (key === 'person')  return base + (pretty ? `personas/${id}/` : `people/${id}.html`);
  return base + ROUTES[key][pretty ? 0 : 1];
};

/* ---------- Preferencias (idioma y tema) ---------- */
const store = {
  get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
  set(k,v){ try { localStorage.setItem(k,v); } catch(e){} }
};
let lang = store.get('aurora-lang') || ((navigator.language||'').toLowerCase().startsWith('es') ? 'es' : 'en');
let theme = store.get('aurora-theme') || document.documentElement.dataset.theme || 'light';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L = v => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[lang] ?? v.en ?? '') : (v ?? '');
const has = v => { const x = L(v); return Array.isArray(x) ? x.length > 0 : String(x).trim() !== ''; };

/* ---------- Textos de interfaz ---------- */
const UI = {
  home:{en:'Home',es:'Inicio'}, about:{en:'About',es:'Acerca de'}, research:{en:'Research',es:'Investigación'},
  learn:{en:'Learn',es:'Aprende'}, people:{en:'People',es:'Personas'}, notes:{en:'Lab Notes',es:'Lab Notes'},
  join:{en:'Join Us',es:'Súmate'}, pubs:{en:'Publications',es:'Publicaciones'}, contact:{en:'Contact',es:'Contacto'},
  menu:{en:'Menu',es:'Menú'}, night:{en:'Night Lab',es:'Night Lab'}, light:{en:'Light',es:'Claro'},
  heroLabel:{en:'Independent research initiative',es:'Iniciativa independiente de investigación'},
  heroTitle:{en:'Curiosity is where everything begins.',es:'La curiosidad es donde todo comienza.'},
  heroDesc:{en:'Aurora is a soft robotics research space that brings together design, creative ideas and experimentation. The initiative welcomes students who, from their first encounters with the field, progressively take part in research projects through reading scientific papers, prototyping and experiments.',es:'Aurora es un espacio de investigación en robótica blanda que combina el diseño, las ideas creativas y la experimentación. La iniciativa integra a estudiantes que, desde sus primeros acercamientos a esta disciplina, participan progresivamente en proyectos de investigación, a través de lecturas de artículos científicos, prototipos y experimentos.'},
  ctaResearch:{en:'Explore our research',es:'Explora nuestra investigación'}, ctaTeam:{en:'Meet our team',es:'Conoce al equipo'},
  pillarsTitle:{en:'Research. Create. Share.',es:'Investigar. Crear. Compartir.'},
  explore:{en:'Explore',es:'Explorar'}, create:{en:'Create',es:'Crear'}, share:{en:'Share',es:'Compartir'},
  exploreD:{en:'Scientific research and experimentation.',es:'Investigación científica y experimentación.'},
  createD:{en:'Hands-on learning and creative engineering.',es:'Aprendizaje práctico e ingeniería creativa.'},
  shareD:{en:'Open knowledge and collaborative discovery.',es:'Conocimiento abierto y descubrimiento colaborativo.'},
  exploringTitle:{en:'What are we exploring?',es:'¿Qué estamos explorando?'},
  allProjects:{en:'All projects',es:'Todos los proyectos'},
  latestTitle:{en:'Latest from the Lab',es:'Lo último del laboratorio'},
  allNotes:{en:'All lab notes',es:'Todas las notas'},
  learnTitle:{en:'Learn with Aurora',es:'Aprende con Aurora'},
  soon:{en:'Coming soon.',es:'Muy pronto.'},
  learnDesc:{en:'Open tutorials on soft robotics.',es:'Tutoriales abiertos de robótica blanda.'},
  mindsTitle:{en:'The team',es:'El equipo'},
  joinTitle:{en:'Join the exploration',es:'Súmate a la exploración'},
  joinDesc:{en:'Students, researchers and institutions who want to learn, collaborate or build something together are welcome.',es:'Estudiantes, investigadores e instituciones que quieran aprender, colaborar o construir algo juntos son bienvenidos.'},
  joinCta:{en:'Join Aurora',es:'Súmate a Aurora'},
  team:{en:'Team',es:'Equipo'}, year:{en:'Year',es:'Año'}, status:{en:'Status',es:'Estado'}, area:{en:'Area',es:'Área'},
  all:{en:'All',es:'Todas'}, noResults:{en:'Nothing matches these filters yet.',es:'Todavía no hay resultados con estos filtros.'},
  photo:{en:'Photo coming soon',es:'Foto próximamente'},
  photoOf:{en:'Photo · ',es:'Foto · '},
  readMore:{en:'Read',es:'Leer'}, view:{en:'View project',es:'Ver proyecto'}
};
const t = k => L(UI[k]);

/* ---------- Ayudas ---------- */
const areaName = id => L((A.areas.find(a => a.id === id) || {}).name) || id;
const person = id => A.people.find(p => p.id === id);
const personName = id => (person(id) || {}).name || id;
const projects = () => A.projects.filter(p => !p.draft);
const notes = () => A.notes.filter(n => !n.draft).slice().sort((a,b) => String(b.date).localeCompare(String(a.date)));
const fmtDate = d => {
  if (!d) return '';
  const [y,m,day] = String(d).split('-');
  if (!m) return y;
  const dt = new Date(+y, +m-1, +(day||1));
  return dt.toLocaleDateString(lang === 'es' ? 'es-CL' : 'en-GB', day ? {day:'numeric',month:'long',year:'numeric'} : {month:'long',year:'numeric'});
};
const ph = (src, label, cls='') => src
  ? `<div class="ph ${cls}"><img src="${esc(base+src)}" alt="${esc(label)}" loading="lazy"></div>`
  : `<div class="ph ${cls}" role="img" aria-label="${esc(t('photo'))}"><span>${esc(label || t('photo'))}</span></div>`;
const status = s => `<span class="status" data-s="${esc(s)}">${esc(L(A.statuses[s]))}</span>`;
const list = arr => `<ul>${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;

/* ---------- Header y footer ---------- */
const NAV = ['home','about','research','learn','people','notes','pubs','join'];
const current = {project:'research', person:'people', contact:'join', publications:'pubs'}[page] || page;

function renderChrome(){
  const h = document.getElementById('site-header');
  h.className = 'site-header';
  h.innerHTML = `<div class="wrap nav">
    <a class="brand" href="${U('home')}" aria-label="Aurora Research Initiative — ${esc(t('home'))}">
      <img class="logo-day" src="${base}img/aurora-simbolo.png" alt="" width="54" height="34"><img class="logo-night" src="${base}img/aurora-simbolo-night.png" alt="" width="54" height="34">
      <span><b>Aurora</b><small>Research Initiative</small></span></a>
    <ul class="menu" id="menu">${NAV.map(k => `<li><a href="${U(k)}"${k===current?' aria-current="page"':''}>${esc(t(k))}</a></li>`).join('')}</ul>
    <div class="toggles">
      <button class="tgl" id="tgl-lang" aria-label="Language / Idioma">${lang === 'en' ? 'ES' : 'EN'}</button>
      <button class="tgl" id="tgl-theme" aria-label="Light / Night Lab" aria-pressed="${theme==='night'}">${theme === 'night' ? '☀<span class="tl"> ' + esc(t('light')) + '</span>' : '☾<span class="tl"> ' + esc(t('night')) + '</span>'}</button>
      <button class="tgl burger" id="tgl-menu" aria-expanded="false" aria-controls="menu">${esc(t('menu'))}</button>
    </div></div>`;
  h.querySelector('#tgl-lang').onclick = () => { lang = lang === 'en' ? 'es' : 'en'; store.set('aurora-lang', lang); render(); };
  h.querySelector('#tgl-theme').onclick = () => { theme = theme === 'night' ? 'light' : 'night'; store.set('aurora-theme', theme); applyTheme(); renderChrome(); };
  const mb = h.querySelector('#tgl-menu'), menu = h.querySelector('#menu');
  mb.onclick = () => { const o = menu.classList.toggle('open'); mb.setAttribute('aria-expanded', o); };

  const f = document.getElementById('site-footer');
  const s = A.site.social, ext = [['GitHub',s.github],['Instagram',s.instagram],['LinkedIn',s.linkedin]].filter(x => x[1]);
  f.className = 'site-footer';
  f.innerHTML = `<div class="wrap">
    <div class="fgrid">
      <div><img class="logo-day" src="${base}img/aurora-logo.png" alt="Aurora Research" style="width:92px"><img class="logo-night" src="${base}img/aurora-logo-night.png" alt="Aurora Research" style="width:92px">
        <p class="fname">${esc(A.site.name)}</p></div>
      <div><h4>${lang==='es'?'Explorar':'Explore'}</h4><ul>
        ${['about','research','learn','people','notes','pubs','contact'].map(k => `<li><a href="${U(k)}">${esc(t(k))}</a></li>`).join('')}
      </ul></div>
      <div><h4>${lang==='es'?'Contacto':'Contact'}</h4><ul>
        <li>${esc(A.site.city)}</li>
        <li><a href="mailto:${esc(A.site.email)}">${esc(A.site.email)}</a></li>
        ${ext.map(([n,u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${n} ↗</a></li>`).join('')}
      </ul></div>
    </div>
    <div class="fbottom"><span>${lang==='es'?'Iniciativa independiente de investigación':'Independent Research Initiative'}</span><span>© ${new Date().getFullYear()} Aurora Research Initiative</span></div>
  </div>`;
}
function applyTheme(){ document.documentElement.dataset.theme = theme; }

/* ---------- Bloques reutilizables ---------- */
const projectCard = p => `<a class="project reveal" href="${U('project', esc(p.id))}">
  ${ph(p.image, t('photoOf') + L(p.title))}
  <div><div class="meta">${status(p.status)}<span class="label">${esc(p.areas.map(areaName).join(' · '))} · ${esc(p.year)}</span></div>
  <h3>${esc(L(p.title))}</h3><p class="muted" style="margin:0 0 8px">${esc(L(p.summary))}</p>
  <span class="who">${esc(t('team'))}: ${esc(p.members.map(personName).join(', '))}</span></div></a>`;

const cutPh = p => `<div class="ph cut"><img class="cut-orig" src="${esc(base+p.photo)}" alt="" loading="lazy"><span class="cut-tint"></span><img class="cut-img" src="${esc(base+p.cutout)}" alt="${esc(p.name)}" loading="lazy"></div>`;
const personCard = (p, cut) => `<a class="person reveal" href="${U('person', esc(p.id))}">
  ${cut && p.cutout && p.photo ? cutPh(p) : ph(p.photo, t('photoOf') + p.name)}
  <div><h3>${esc(p.name)}</h3><div class="role">${esc(L(p.role))}</div>
  ${has(p.study) ? `<p class="muted" style="margin:6px 0 0;font-size:.92rem">${esc(L(p.study))}</p>` : ''}</div></a>`;

/* Equipo: primero las integrantes, luego la fundadora centrada en la fila siguiente */
const teamGrid = (cut) => {
  // Una sola fila. Inicio: integrantes y luego la fundadora. Personas: la fundadora primero.
  const cur = A.people.filter(p => p.group === 'current');
  const members = cur.filter(p => !p.founder), founders = cur.filter(p => p.founder);
  const list = cut ? members.concat(founders) : founders.concat(members);
  return `<div class="people team four">${list.map(p => personCard(p, cut)).join('')}</div>`;
};

const noteItem = n => `<article class="note reveal" id="${esc(n.id)}">
  <div><div class="date">${esc(fmtDate(n.date))}</div><div class="label" style="margin-top:6px">${esc(L(A.noteCategories[n.category]))}</div></div>
  <div><h3>${esc(L(n.title))}</h3><p>${esc(L(n.body))}</p>
  ${n.image ? `<div class="note-img">${ph(n.image, L(n.title))}</div>` : ''}
  <div class="muted" style="font-size:.88rem">${esc(personName(n.author))}</div>
  <div class="tags">${(n.tags||[]).map(x => `<span class="chip">#${esc(x)}</span>`).join('')}</div></div></article>`;

const shead = (num, label, title, extra='', desc='') => `<div class="shead"><div><span class="num">${esc(num)} — ${esc(label)}</span><h2>${esc(title)}</h2></div>${extra}${desc ? `<p class="lead">${esc(desc)}</p>` : ''}</div>`;

/* ---------- Páginas ---------- */
const PAGES = {

home(){
  const es = lang === 'es', ns = notes();
  return `
  <section class="hero"><div class="wrap hero-grid">
    <div>
      <span class="label">${esc(t('heroLabel'))}</span>
      <h1>${es ? 'Explorando el mundo de Soft Robotics' : 'Exploring the world of Soft Robotics'}</h1>
      <p class="lead">${esc(t('heroDesc'))}</p>
    </div>
    <div class="hero-visual">
      <div class="aurora"><i></i><i></i></div>
      <span class="ring"></span><span class="ring r2"></span>
      <span class="tick" style="top:2%;left:50%;transform:translateX(-50%)">33.45° S</span>
      <span class="tick" style="bottom:2%;left:50%;transform:translateX(-50%)">70.66° W</span>
      <div class="logo-wrap">
        <img class="logo-day" src="${base}img/aurora-logo.png" alt=""><img class="logo-night" src="${base}img/aurora-logo-night.png" alt="">
        <span class="star-spot" id="star-spot"></span>
      </div>
    </div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="shead"><div><h2 class="h-small">${es ? 'Aurora es:' : 'Aurora is:'}</h2></div></div>
    <div class="pillars">
      <a class="pillar reveal" href="${U('research')}"><span class="n">01 /</span><h3>${esc(t('explore'))}</h3><p>${esc(t('exploreD'))}</p><span class="go">${esc(t('research'))} →</span></a>
      <a class="pillar reveal" href="${U('learn')}"><span class="n">02 /</span><h3>${esc(t('create'))}</h3><p>${esc(t('createD'))}</p><span class="go">${esc(t('learn'))} →</span></a>
      <a class="pillar reveal" href="${U('notes')}"><span class="n">03 /</span><h3>${esc(t('share'))}</h3><p>${esc(t('shareD'))}</p><span class="go">${esc(t('notes'))} →</span></a>
    </div>
  </div></section>

  <section class="section"><div class="wrap">
    ${shead('01', t('notes'), es ? 'Bitácora auroréstica' : 'The Aurora logbook', `<a class="textlink" href="${U('notes')}">${esc(t('allNotes'))} →</a>`)}
    <div class="latest">
      ${ph(A.homePhotos.big, es?'El equipo de Aurora':'The Aurora team', 'big reveal')}
      ${ns.slice(0,2).map(n => `<a class="note-teaser reveal" href="${U('notes')}#${esc(n.id)}"><span class="label">${esc(fmtDate(n.date))} · ${esc(L(A.noteCategories[n.category]))}</span><h3>${esc(L(n.title))}</h3><p>${esc(L(n.body))}</p></a>`).join('')}
      ${ph(A.homePhotos.small1, es?'Fabricando':'Fabricating', 'small reveal')}
      ${ph(A.homePhotos.small2, es?'Moldes':'Molds', 'small reveal')}
    </div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="band soft reveal"><span class="label">02 — ${esc(t('learnTitle'))}</span>
      <p class="soon">${esc(t('soon'))}</p><p class="muted" style="max-width:56ch;margin:0">${esc(t('learnDesc'))}</p></div>
  </div></section>

  <section class="section"><div class="wrap">
    ${shead('03', t('people'), t('mindsTitle'), `<a class="textlink" href="${U('people')}">${esc(t('people'))} →</a>`)}
    ${teamGrid(true)}
  </div></section>

  <section class="section"><div class="wrap">
    ${shead('04', es ? 'Espacios' : 'Spaces', es ? 'Espacios donde Aurora puede experimentar' : 'Spaces where Aurora can experiment', '', es ? 'Muchas gracias por su colaboración.' : 'Thank you so much for your collaboration.')}
    <div class="spaces">${A.spaces.map(x => x.url
      ? `<a class="space reveal" href="${esc(x.url)}" target="_blank" rel="noopener"><span class="space-name">${esc(x.name)} <span class="space-arrow">↗</span></span><span class="muted">${esc(x.full)}</span></a>`
      : `<div class="space reveal"><span class="space-name">${esc(x.name)}</span><span class="muted">${esc(x.full)}</span></div>`).join('')}</div>
  </div></section>`;
},

about(){
  const es = lang === 'es';
  let n = 0;
  const S = (label, html) => `<div class="block split reveal"><span class="label">${String(++n).padStart(2,'0')} — ${esc(label)}</span><div class="prose">${html}</div></div>`;
  return `
  <section class="page-head"><div class="wrap">
    <span class="label">${esc(t('about'))} Aurora</span>
    <h1>${es ? 'Sumergiéndonos en el mundo de la Robótica Blanda.' : 'Diving into the world of Soft Robotics.'}</h1>
  </div></section>
  <section><div class="wrap">
    ${S(es?'Qué es Aurora':'What is Aurora', es ? `
      <p>Aurora Research Initiative es una iniciativa independiente de investigación, experimentación tecnológica y formación científica, fundada en Santiago de Chile en 2026.</p>
      <p>Exploramos la intersección entre la ingeniería, la robótica, el diseño y la creatividad, con especial interés en la robótica blanda y las interfaces de interacción física.</p>
      <p>Además, en búsqueda de formar nuevas generaciones de investigadores y compartir conocimiento a través de la experimentación, la mentoría y el aprendizaje práctico.</p>` : `
      <p>Aurora Research Initiative is an independent initiative for research, technological experimentation and scientific training, founded in Santiago, Chile, in 2026.</p>
      <p>We explore the intersection of engineering, robotics, design and creativity, with a special interest in soft robotics and physical interaction interfaces.</p>
      <p>We also aim to train new generations of researchers and to share knowledge through experimentation, mentoring and hands-on learning.</p>`)}
    ${S(es?'Misión':'Mission', `<p>${es ? 'Impulsar la investigación interdisciplinaria y la formación científica en una etapa temprana mediante la experimentación, el desarrollo tecnológico y el conocimiento abierto.' : 'To foster interdisciplinary research and early-stage scientific training through experimentation, technological development and open knowledge.'}</p>`)}
    ${S(es?'Visión':'Vision', `<p>${es ? 'Crecer hasta ser una plataforma internacional de investigación, divulgación y educación tecnológica, donde la curiosidad sea siempre el punto de partida.' : 'To grow into an international platform for research, science communication and technology education, where curiosity is always the starting point.'}</p>`)}
    ${S(es?'Una iniciativa abierta a la colaboración':'An initiative open to collaboration', es ? `
      <p>Actualmente, Aurora desarrolla un programa de mentoría científica dirigido a estudiantes de la Facultad de Ciencias Físicas y Matemáticas de la Universidad de Chile.</p>
      <p>Como iniciativa independiente, aspiramos a construir vínculos con otras universidades, investigadores y centros de investigación, promoviendo la colaboración interdisciplinaria e internacional.</p>` : `
      <p>Aurora currently runs a scientific mentoring program for students of the Faculty of Physical and Mathematical Sciences at Universidad de Chile.</p>
      <p>As an independent initiative, we aim to build connections with other universities, researchers and research centers, fostering interdisciplinary and international collaboration.</p>`)}
    ${S(es?'Filosofía':'Philosophy', `<p>${es ? 'Creemos que cada experimento es una oportunidad para aprender. Los buenos resultados nos permiten avanzar, mientras que los inesperados nos invitan a cuestionar, analizar y explorar nuevas posibilidades.' : 'We believe every experiment is an opportunity to learn. Good results let us move forward, while unexpected ones invite us to question, analyse and explore new possibilities.'}</p>`)}
    ${S(es?'Valores':'Values', `<div class="values">${L(A.values).map(v => `<span>${esc(v)}</span>`).join('')}</div>`)}
  </div></section>

  <section class="section"><div class="wrap">
    <figure class="founder-note reveal">
      <blockquote>${es ? `
        <p>«Aurora nace de mi pasión por la investigación, la ingeniería, la creatividad y el arte, pero también de mi deseo de generar oportunidades para que más estudiantes, en una etapa temprana, puedan explorar el mundo científico académico.</p>
        <p>Quiero construir un espacio donde se sientan seguras de hacer preguntas, de dar sus primeros pasos sin miedo, donde aprender implique experimentar y donde la curiosidad pueda convertirse en conocimiento.</p>
        <p>Porque todavía hay muchísimo por explorar».</p>` : `
        <p>“Aurora was born from my passion for research, engineering, creativity and art, but also from my wish to create opportunities for more students, at an early stage, to explore the world of academic science.</p>
        <p>I want to build a space where they feel safe to ask questions and take their first steps without fear, where learning means experimenting, and where curiosity can become knowledge.</p>
        <p>Because there is still so much to explore.”</p>`}
      </blockquote>
      <figcaption><a href="${U('person', 'carolina-silva')}"><strong>Carolina Silva</strong></a><span class="label">Founder &amp; Research Lead</span></figcaption>
    </figure>
  </div></section>

  ${A.collaborators.length ? `<section class="section"><div class="wrap">
    <div class="thanks reveal">
      <span class="label">${es?'Colaboraciones':'Collaborations'}</span>
      <h2>${es ? 'Agradecemos enormemente a quienes han apoyado a Aurora.' : 'We are deeply grateful to those who have supported Aurora.'}</h2>
      <ul class="thanks-list">${A.collaborators.map(c => `<li>${c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.name)} ↗</a>` : esc(c.name)}</li>`).join('')}</ul>
    </div>
  </div></section>` : ''}

  <section class="this-is"><div class="wrap"><p class="reveal"><em>This is Aurora.</em></p></div></section>`;
},

research(){
  const es = lang === 'es', act = A.areas.filter(a => a.active), fut = A.areas.filter(a => !a.active);
  return `
  <section class="page-head"><div class="wrap">
    <span class="label">${esc(t('research'))}</span>
    <h1>${es ? 'Lo que estamos explorando.' : 'What we are exploring.'}</h1>
  </div></section>
  <section><div class="wrap">
    <div class="split block"><span class="label">01 — ${es?'Líneas principales':'Main lines'}</span>
      <div class="areas">${act.map((a,i) => `<div class="area area-short reveal"><span class="label">${i===0 ? (es?'Eje central':'Core') : (es?'Rama':'Branch')}</span><h3>${esc(L(a.name))}</h3></div>`).join('')}</div></div>
    <div class="split block"><span class="label">02 — ${es?'Interés futuro':'Future interest'}</span>
      <div class="future">${fut.map(a => `<span>${esc(L(a.name))}</span>`).join('')}</div></div>
  </div></section>
  <section class="section"><div class="wrap">
    ${shead('03', es?'Proyectos':'Projects', es?'Proyectos':'Projects')}
    <div class="plist" id="plist">${projects().map(projectCard).join('')}</div>
  </div></section>`;
},

project(){
  const p = A.projects.find(x => x.id === body.dataset.id);
  if (!p) return `<section class="page-head"><div class="wrap"><h1>404</h1></div></section>`;
  const es = lang === 'es';
  document.title = L(p.title) + ' · Aurora Research';
  const secs = [
    ['summary', es?'Resumen':'Summary'], ['motivation', es?'Motivación':'Motivation'], ['objectives', es?'Objetivos':'Objectives'],
    ['hypothesis', es?'Hipótesis':'Hypothesis'], ['methodology', es?'Metodología':'Methodology'], ['design', es?'Proceso de diseño':'Design process'],
    ['fabrication', es?'Fabricación':'Fabrication'], ['prototypes', es?'Prototipos e iteraciones':'Prototypes & iterations'],
    ['experiments', es?'Experimentos':'Experiments'], ['results', es?'Resultados':'Results'], ['limitations', es?'Limitaciones':'Limitations'],
    ['future', es?'Trabajo futuro':'Future work']
  ].filter(([k]) => has(p[k]));
  let n = 0;
  const num = () => String(++n).padStart(2,'0');
  const blk = (label, html) => `<div class="block split reveal"><span class="label">${num()} — ${esc(label)}</span><div class="prose">${html}</div></div>`;
  return `
  <section class="page-head"><div class="wrap">
    <a class="textlink" href="${U('research')}">← ${esc(t('research'))}</a>
    <h1 style="margin-top:22px">${esc(L(p.title))}</h1>
    ${has(p.question) ? `<p class="question">${esc(L(p.question))}</p>` : ''}
    <dl class="facts">
      <div><dt>${esc(t('status'))}</dt><dd>${status(p.status)}</dd></div>
      <div><dt>${esc(t('area'))}</dt><dd>${esc(p.areas.map(areaName).join(', '))}</dd></div>
      <div><dt>${esc(t('year'))}</dt><dd>${esc(p.year)}</dd></div>
      <div><dt>${esc(t('team'))}</dt><dd>${p.members.map(m => `<a href="${U('person', esc(m))}">${esc(personName(m))}</a>`).join(', ')}</dd></div>
    </dl>
    ${ph(p.image, t('photoOf') + L(p.title), 'hero-img')}
  </div></section>
  <section><div class="wrap">
    ${(p.gallery||[]).length ? `<div class="block reveal"><span class="label">${es?'Proceso':'Process'}</span><div class="pgallery">${p.gallery.map(g => `<a href="${esc(base+g)}" target="_blank" rel="noopener">${ph(g, L(p.title))}</a>`).join('')}</div></div>` : ''}
    ${secs.map(([k,label]) => blk(label, Array.isArray(L(p[k])) ? list(L(p[k])) : `<p>${esc(L(p[k]))}</p>`)).join('')}
    ${p.publications && p.publications.length ? blk(es?'Publicaciones relacionadas':'Related publications', list(p.publications)) : ''}
    ${p.files && p.files.length ? blk(es?'Código, archivos y datos':'Code, files & data', `<ul>${p.files.map(f => `<li><a href="${esc(f.url)}">${esc(f.label)}</a></li>`).join('')}</ul>`) : ''}
    ${p.references && p.references.length ? blk(es?'Referencias':'References', `<ul>${p.references.map(r => `<li>${r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.text)} ↗</a>` : esc(r.text)}</li>`).join('')}</ul>`) : ''}
  </div></section>`;
},

people(){
  const es = lang === 'es';
  const groups = [['current', es?'Integrantes actuales':'Current members'], ['collaborator', es?'Colaboradores':'Collaborators'], ['visiting', es?'Investigadores visitantes':'Visiting researchers'], ['alumni', 'Alumni']];
  return `
  <section class="page-head"><div class="wrap">
    <span class="label">${esc(t('people'))}</span>
    <h1>${es ? 'Las personas que hacen posible Aurora.' : 'The people who make Aurora possible.'}</h1>
  </div></section>
  <section><div class="wrap">
    ${groups.map(([g,label]) => { const ms = A.people.filter(p => p.group === g); return ms.length ? `<div class="block"><span class="label">${esc(label)}</span><div style="margin-top:24px">${g === 'current' ? teamGrid() : `<div class="people">${ms.map(personCard).join('')}</div>`}</div></div>` : ''; }).join('')}
  </div></section>`;
},

person(){
  const p = person(body.dataset.id);
  if (!p) return `<section class="page-head"><div class="wrap"><h1>404</h1></div></section>`;
  const es = lang === 'es';
  document.title = p.name + ' · Aurora Research';
  const bio = L(p.bio);
  const paras = Array.isArray(bio) ? bio : (bio ? [bio] : []);
  const links = [...(p.linkedin ? [{label:'LinkedIn', url:p.linkedin}] : []), ...(p.links || [])];
  return `
  <section class="page-head"><div class="wrap">
    <a class="textlink" href="${U('people')}">← ${esc(t('people'))}</a>
    <div class="hero-grid" style="margin-top:30px;align-items:start">
      <div><span class="label">${esc(L(p.role))}</span><h1>${esc(p.name)}</h1>${has(p.study) ? `<p style="margin-top:-6px">${esc(L(p.study))}</p>` : ''}
        ${links.length ? `<div class="btns" style="margin-top:20px">${links.map(l => `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('')}</div>` : ''}</div>
      <div style="max-width:340px;width:100%">${ph(p.photo, t('photoOf') + p.name, 'portrait')}</div>
    </div>
  </div></section>
  ${paras.length ? `<section><div class="wrap"><div class="block split reveal"><span class="label">Bio</span><div class="prose bio">${paras.map(x => `<p>${esc(x)}</p>`).join('')}</div></div></div></section>`
    : `<section><div class="wrap"><div class="block split"><span class="label">Bio</span><p class="muted">${es?'Biografía próximamente.':'Bio coming soon.'}</p></div></div></section>`}`;
},

notes(){
  const es = lang === 'es', ns = notes();
  const tags = [...new Set(ns.flatMap(n => n.tags||[]))].sort();
  return `
  <section class="page-head"><div class="wrap">
    <span class="label">${esc(t('notes'))} — ${es?'Bitácora de investigación':'Research journal'}</span>
    <h1>${es ? 'Bitácora auroréstica.' : 'The Aurora logbook.'}</h1>
  </div></section>
  <section><div class="wrap">
    <div class="filters" role="search">
      <label>${es?'Buscar':'Search'}<input id="n-q" type="search" placeholder="${es?'silicona, gripper…':'silicone, gripper…'}"></label>
      <label>${es?'Categoría':'Category'}<select id="n-cat"><option value="">${esc(t('all'))}</option>${Object.keys(A.noteCategories).map(c => `<option value="${esc(c)}">${esc(L(A.noteCategories[c]))}</option>`).join('')}</select></label>
      <label>${es?'Etiqueta':'Tag'}<select id="n-tag"><option value="">${esc(t('all'))}</option>${tags.map(x => `<option>${esc(x)}</option>`).join('')}</select></label>
    </div>
    <div id="nlist"></div>
  </div></section>`;
},

publications(){
  const es = lang === 'es', ps = A.publications.filter(p => !p.draft);
  const sec = id => ps.filter(p => p.section === id);
  const links = p => `${p.doi ? `<a class="textlink" href="https://doi.org/${esc(p.doi)}" target="_blank" rel="noopener">DOI: ${esc(p.doi)} ↗</a>` : ''}${p.url ? `<a class="textlink" href="${esc(p.url)}" target="_blank" rel="noopener">${es?'Documento':'Paper'} ↗</a>` : ''}`;
  const tools = p => p.doi ? `<button class="tgl" data-copy="cite" data-id="${esc(p.id)}">${es?'Copiar referencia':'Copy citation'}</button><button class="tgl" data-copy="bib" data-id="${esc(p.id)}">BibTeX</button>` : '';
  const item = (p, top) => `<article class="pubitem${p.image ? ' has-img' : ''}">
    ${p.image ? `<div class="pubimg">${ph(p.image, p.title)}</div>` : ''}
    <div class="label">${esc(top)}</div>
    <div><h3>${esc(p.title)}</h3>
      ${has(p.desc) ? `<p class="muted" style="margin:0 0 6px">${esc(L(p.desc))}</p>` : ''}
      ${p.authors ? `<p style="margin:0 0 4px">${esc([].concat(p.authors).join(', '))}</p>` : ''}
      ${p.venue ? `<p style="margin:0"><em>${esc(p.venue)}</em>${p.volume ? `, vol. ${esc(p.volume)}` : ''}${p.issue ? `, no. ${esc(p.issue)}` : ''}${p.column ? ` · <span class="muted">${esc(p.column)}</span>` : ''}</p>` : ''}
      ${has(p.highlight) ? `<p class="highlight">★ ${esc(L(p.highlight))}</p>` : ''}
      ${(p.doi || p.url) ? `<div class="pubtools">${links(p)}${tools(p)}</div>` : ''}
    </div></article>`;
  const events = [...new Set(sec('conferences').map(p => p.event))];
  let n = 0; const num = () => String(++n).padStart(2,'0');
  return `
  <section class="page-head"><div class="wrap">
    <span class="label">${esc(t('pubs'))}</span>
    <h1>${es ? 'Contribuciones científicas.' : 'Scientific contributions.'}</h1>
  </div></section>
  <section><div class="wrap">
    ${sec('articles').length ? `<div class="block split"><span class="label">${num()} — ${es?'Artículos':'Articles'}</span><div>${sec('articles').map(p => item(p, `${p.year} · ${p.tag || ''}`)).join('')}</div></div>` : ''}
    ${sec('doctoral').length ? `<div class="block split"><span class="label">${num()} — ${es?'Investigación doctoral':'Doctoral research'}</span><div>${sec('doctoral').map(p => item(p, `${es?'Investigación doctoral':'Doctoral research'} · ${p.tag || ''}`)).join('')}</div></div>` : ''}
    ${events.length ? `<div class="block split"><span class="label">${num()} — ${es?'Conferencias':'Conferences'}</span><div>
      ${events.map(ev => { const items = sec('conferences').filter(p => p.event === ev); const place = items.find(p => has(p.place));
        const img = (items.find(p => p.eventImage) || {}).eventImage;
        return `<div class="event-group reveal${img ? ' has-img' : ''}">${img ? `<div class="event-img">${ph(img, ev)}</div>` : ''}<div><h3 class="event-name">${esc(ev)}</h3>${place ? `<p class="label" style="margin:0 0 6px">${esc(L(place.place))}</p>` : ''}
          ${items.map(p => item(p, has(p.kind) ? L(p.kind) : L(A.pubTypes[p.type]))).join('')}</div></div>`; }).join('')}
    </div></div>` : ''}
    ${!ps.length ? `<p class="soon">${esc(t('soon'))}</p>` : ''}
  </div></section>`;
},

notfound(){
  const es = lang === 'es';
  return `<section class="page-head" style="min-height:60vh;display:grid;align-content:center"><div class="wrap">
    <span class="label">404</span><h1>${es ? 'Esta página no existe (todavía).' : 'This page does not exist (yet).'}</h1>
    <div class="btns"><a class="btn" href="${U('home')}">${esc(t('home'))}</a></div></div></section>`;
},

learn(){
  const es = lang === 'es';
  return `<section class="page-head" style="min-height:62vh;display:grid;align-content:center"><div class="wrap">
    <span class="label">Aurora Academy — ${esc(t('learn'))}</span>
    <p class="soon" style="font-size:clamp(2.8rem,9vw,6rem)">${esc(t('soon'))}</p>
    <p class="lead">${esc(t('learnDesc'))}</p>
  </div></section>`;
},

join(){
  const es = lang === 'es', open = A.opportunities.filter(o => o.open);
  return `
  <section class="page-head" style="min-height:55vh;display:grid;align-content:center"><div class="wrap">
    <span class="label">${esc(t('join'))}</span>
    ${open.length ? open.map(o => `<h2 style="margin-top:16px">${esc(L(o.title))}</h2><p class="lead">${esc(L(o.desc))}</p>`).join('')
      : `<p class="lead" style="margin-top:18px;max-width:52ch">${es ? 'Gracias por tu interés en formar parte de Aurora. Por el momento, las convocatorias se encuentran cerradas. Las próximas oportunidades se anunciarán en este espacio.' : 'Thank you for your interest in joining Aurora. Calls are currently closed. Upcoming opportunities will be announced here.'}</p>`}
  </div></section>`;
},

contact(){
  const es = lang === 'es';
  return `
  <section class="page-head"><div class="wrap">
    <span class="label">${esc(t('contact'))}</span>
    <h1>${es ? 'Escríbenos.' : 'Write to us.'}</h1>
    <p class="lead">${es ? 'Para sumarte, colaborar o simplemente compartir una pregunta.' : 'To join, collaborate or simply share a question.'}</p>
  </div></section>
  <section><div class="wrap split">
    <div><span class="label">Email</span><p style="margin-top:8px"><a href="mailto:${esc(A.site.email)}">${esc(A.site.email)}</a></p>
      <span class="label">${es?'Ubicación':'Location'}</span><p style="margin-top:8px">${esc(A.site.city)}</p></div>
    <form class="contact" id="contact-form">
      <label>${es?'Nombre':'Name'}<input name="name" required autocomplete="name"></label>
      <label>${es?'Motivo':'Reason'}<select name="reason">
        <option>${es?'Quiero sumarme':'I want to join'}</option><option>${es?'Colaboración':'Collaboration'}</option><option>${es?'Otro':'Other'}</option></select></label>
      <label>${es?'Mensaje':'Message'}<textarea name="message" required></textarea></label>
      <div><button class="btn" type="submit">${es?'Abrir en mi correo':'Open in my email'}</button></div>
      <p class="notice">${es ? 'Este formulario no guarda datos: abre tu aplicación de correo con el mensaje listo para enviar.' : 'This form stores no data: it opens your email app with the message ready to send.'}</p>
    </form>
  </div></section>`;
}
};

/* ---------- Interacciones por página ---------- */
function wire(){
  if (page === 'notes'){
    const nl = document.getElementById('nlist'), q = document.getElementById('n-q'), c = document.getElementById('n-cat'), tg = document.getElementById('n-tag');
    const run = () => {
      const s = q.value.trim().toLowerCase();
      const r = notes().filter(n => (!c.value || n.category === c.value) && (!tg.value || (n.tags||[]).includes(tg.value)) &&
        (!s || (L(n.title) + ' ' + L(n.body) + ' ' + (n.tags||[]).join(' ')).toLowerCase().includes(s)));
      nl.innerHTML = r.length ? r.map(noteItem).join('') : `<p class="empty">${esc(t('noResults'))}</p>`;
      reveal();
    };
    q.oninput = run; c.onchange = run; tg.onchange = run; run();
  }
  if (page === 'publications'){
    const es = lang === 'es';
    const au = p => [].concat(p.authors || []);
    const cite = p => `${au(p).join(', ')}${au(p).length ? ', ' : ''}"${p.title}," ${p.venue}${p.volume ? ', vol. ' + p.volume : ''}${p.issue ? ', no. ' + p.issue : ''}, ${p.year}.${p.doi ? ' doi: ' + p.doi : ''}`;
    const bib = p => p.bibtex || `@article{${p.id},\n  title = {${p.title}},\n${au(p).length ? `  author = {${au(p).join(' and ')}},\n` : ''}  journal = {${p.venue}},\n${p.volume ? `  volume = {${p.volume}},\n` : ''}${p.issue ? `  number = {${p.issue}},\n` : ''}  year = {${p.year}}${p.doi ? `,\n  doi = {${p.doi}}` : ''}\n}`;
    document.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => {
      const p = A.publications.find(x => x.id === b.dataset.id);
      const txt = b.dataset.copy === 'bib' ? bib(p) : cite(p), old = b.textContent;
      const done = ok => { b.textContent = ok ? (es?'¡Copiado!':'Copied!') : (es?'No se pudo copiar':'Could not copy'); setTimeout(() => b.textContent = old, 1600); };
      try { navigator.clipboard.writeText(txt).then(() => done(true), () => done(false)); } catch(e){ done(false); }
    });
  }
  if (page === 'home'){
    // Al acercarse a la estrellita del logo aparecen 4 estrellas blancas que destellan
    const spot = document.getElementById('star-spot');
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C12.9 7.6 16.4 11.1 24 12C16.4 12.9 12.9 16.4 12 24C11.1 16.4 7.6 12.9 0 12C7.6 11.1 11.1 7.6 12 0Z"/></svg>';
    let busy = false;
    const burst = () => {
      if (busy || reduce || !spot) return;
      busy = true;
      for (let i = 0; i < 4; i++){
        const st = document.createElement('i');
        st.className = 'sparkle';
        st.innerHTML = STAR;
        const ang = (i / 4) * Math.PI * 2 + Math.random() * 1.2, dist = 26 + Math.random() * 46;
        st.style.left = `calc(50% + ${Math.cos(ang) * dist}px)`;
        st.style.top = `calc(50% + ${Math.sin(ang) * dist}px)`;
        st.style.setProperty('--sz', (16 + Math.random() * 14).toFixed(0) + 'px');
        st.style.animationDelay = (i * 0.12 + Math.random() * 0.1).toFixed(2) + 's';
        spot.appendChild(st);
        setTimeout(() => st.remove(), 1700);
      }
      setTimeout(() => busy = false, 900);
    };
    if (spot){ spot.addEventListener('pointerenter', burst); spot.addEventListener('click', burst); }
  }
  if (page === 'contact'){
    document.getElementById('contact-form').onsubmit = e => {
      e.preventDefault();
      const f = e.target, subj = `[Aurora] ${f.reason.value} — ${f.name.value}`;
      location.href = `mailto:${A.site.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(f.message.value)}`;
    };
  }
}

/* Aparición suave al hacer scroll */
let io;
function reveal(){
  const els = document.querySelectorAll('.reveal:not(.in)');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  io = io || new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target); } }), {rootMargin:'0px 0px -8% 0px'});
  els.forEach(e => io.observe(e));
}

/* En párrafos, "robótica blanda" se muestra como "soft robotics" en serif con "soft" en cursiva.
   En títulos, subtítulos y etiquetas se deja la tipografía original. */
const RB = /(rob[oó]tica blanda|soft robotics)/gi, RB1 = /rob[oó]tica blanda|soft robotics/i;
function serifize(root){
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n =>
    (RB1.test(n.nodeValue) && !n.parentElement.closest('script,style,.rb,textarea,option')) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  const toSoft = part => { const [w1, w2] = part.split(' '), cap = w => w[0] === w[0].toUpperCase();
    return (cap(w1) ? 'Soft' : 'soft') + ' ' + (cap(w2) ? 'Robotics' : 'robotics'); };
  nodes.forEach(n => {
    // Se quita el artículo: "la robótica blanda" → "soft robotics" ("La …" → "Soft …")
    n.nodeValue = n.nodeValue.replace(/(^|[^\p{L}])(la) (rob[oó]tica blanda)/giu, (m, pre, art, rb) => pre + (art[0] === 'L' ? rb[0].toUpperCase() + rb.slice(1) : rb));
    // Títulos, subtítulos y etiquetas: solo se cambia el texto, con la tipografía original
    const inPara = n.parentElement.closest('p,li,blockquote') && !n.parentElement.closest('h1,h2,h3,h4,h5,h6,.label,.hero-tags');
    if (!inPara) { n.nodeValue = n.nodeValue.replace(RB, toSoft); return; }
    const frag = document.createDocumentFragment();
    n.nodeValue.split(RB).forEach((part, k) => {
      if (k % 2) {
        const span = document.createElement('span'); span.className = 'rb';
        // "robótica blanda" se muestra como "soft robotics" (respetando mayúsculas)
        const [w1, w2] = part.split(' ');
        const cap = w => w[0] === w[0].toUpperCase();
        const soft = cap(w1) ? 'Soft' : 'soft', rob = cap(w2) ? 'Robotics' : 'robotics';
        const it = document.createElement('i'); it.textContent = soft;
        span.append(it, ' ' + rob);
        frag.appendChild(span);
      } else if (part) frag.appendChild(document.createTextNode(part));
    });
    n.parentNode.replaceChild(frag, n);
  });
}

function render(){
  document.documentElement.lang = lang;
  applyTheme();
  renderChrome();
  const main = document.getElementById('app');
  main.innerHTML = (PAGES[page] || PAGES.home)();
  wire();
  serifize(main); serifize(document.getElementById('site-footer'));
  reveal();
  if (location.hash){ const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
}
render();
}
