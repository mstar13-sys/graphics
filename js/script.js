/* BS AI–NLP | Shared interactions for both pages. No dependencies. */
'use strict';
const root = document.documentElement;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
root.classList.add('js');

// 01. Navigation, scroll progress and active section indicator.
const header = document.querySelector('.site-header');
const nav = document.querySelector('.main-nav');
const menuToggle = document.querySelector('.menu-toggle');
const navIndicator = document.querySelector('.nav-indicator');
const navLinks = [...nav.querySelectorAll('[data-nav]')];
const progress = document.querySelector('#scroll-progress');
const mobile = window.matchMedia('(max-width: 940px)');
const home = document.body.classList.contains('home-page');
const heroImage = document.querySelector('.hero-image');
const sections = home ? ['home', 'program', 'curriculum', 'careers', 'admission'].map(id => document.getElementById(id)) : [];
let framePending = false;

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
  menuToggle.querySelector('.menu-label').textContent = open ? 'Close' : 'Menu';
  if (mobile.matches) nav.inert = !open;
  else nav.inert = false;
}
menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', event => { if (event.target.closest('a') && mobile.matches) setMenu(false); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false); menuToggle.focus();
  }
});
mobile.addEventListener('change', () => { setMenu(false); requestUpdate(); });
setMenu(false);
function positionIndicator(link) {
  if (!link || mobile.matches) { navIndicator.style.width = '0'; return; }
  navIndicator.style.width = `${link.offsetWidth}px`;
  navIndicator.style.transform = `translateX(${link.offsetLeft}px)`;
}
function updateScroll() {
  framePending = false;
  const y = window.scrollY;
  // Hysteresis prevents the shrinking header from flickering at the threshold.
  if (y > 100) header.classList.add('compact');
  if (y < 45) header.classList.remove('compact');
  const max = root.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
  if (home) {
    let active = 'home';
    const offset = header.offsetHeight + 100;
    sections.forEach(section => { if (section.getBoundingClientRect().top <= offset) active = section.id; });
    navLinks.forEach(link => {
      if (link.dataset.nav === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    const apply = nav.querySelector('.nav-apply');
    if (active === 'admission') apply.setAttribute('aria-current', 'location');
    else apply.removeAttribute('aria-current');
    positionIndicator(nav.querySelector('[aria-current]'));
    if (heroImage && !reducedMotion.matches) heroImage.style.setProperty('--parallax', `${Math.min(y * .025, 8)}px`);
  } else positionIndicator(nav.querySelector('[aria-current]'));
}
function requestUpdate() {
  if (!framePending) { framePending = true; requestAnimationFrame(updateScroll); }
}
window.addEventListener('scroll', requestUpdate, { passive: true });
window.addEventListener('resize', requestUpdate);
window.addEventListener('load', requestUpdate);
requestUpdate();

// 02. Reveal selected sections only once, as they enter the viewport.
const revealElements = document.querySelectorAll('.reveal, .reveal-image');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target); }
    });
  }, { threshold: .12 });
  revealElements.forEach(element => observer.observe(element));
} else revealElements.forEach(element => element.classList.add('in-view'));

// 03. Educational NLP demonstration. These examples are intentionally predefined.
const sentenceSelect = document.querySelector('#sentence-select');
if (sentenceSelect) {
  const examples = [
    { sentence: 'Artificial intelligence understands language.', meaning: 'AI can interpret human language.', meta: 'English · Statement' },
    { sentence: 'Maayong buntag!', meaning: 'Good morning!', meta: 'Cebuano · Greeting' },
    { sentence: 'Technology connects people.', meaning: 'Technology helps people communicate.', meta: 'English · Statement' }
  ];
  const input = document.querySelector('#nlp-input');
  const tokens = document.querySelector('#nlp-tokens');
  const output = document.querySelector('#nlp-output');
  const meta = document.querySelector('#nlp-meta');
  const pipeline = document.querySelector('#pipeline');
  function renderExample(animate = true) {
    const example = examples[Number(sentenceSelect.value)] || examples[0];
    input.textContent = example.sentence;
    output.textContent = example.meaning;
    meta.textContent = example.meta;
    tokens.replaceChildren();
    // A simple word-and-punctuation split, not a trained tokenizer.
    const words = example.sentence.match(/[\p{L}\p{N}]+|[^\s\p{L}\p{N}]/gu) || [];
    words.forEach((word, index) => {
      const token = document.createElement('span');
      token.textContent = word;
      tokens.append(token);
      if (animate && !reducedMotion.matches && token.animate) token.animate([
        { opacity: 0, transform: 'translateY(8px) scale(.95)' },
        { opacity: 1, transform: 'translateY(0) scale(1)' }
      ], { duration: 270, delay: index * 55, fill: 'backwards', easing: 'ease-out' });
    });
    pipeline.classList.remove('processing');
    if (animate && !reducedMotion.matches) {
      // Restart the short connector animation when the selected sample changes.
      void pipeline.offsetWidth;
      pipeline.classList.add('processing');
    }
  }
  sentenceSelect.addEventListener('change', () => renderExample());
  renderExample(false);
}

// 04. Curriculum accordion. Native details/summary also works without JS.
const pillars = [...document.querySelectorAll('.pillar')];
const art = document.querySelector('#art-shapes');
if (pillars.length && art) {
  const diagrams = [
    '<path class="art-line" d="M200 48 78 116 78 206 200 238 322 206 322 116Z M200 48V238 M78 116 322 206 M322 116 78 206"/><circle class="art-accent" cx="200" cy="143" r="34"/><circle class="art-dot" cx="200" cy="48" r="7"/><circle class="art-dot" cx="78" cy="116" r="7"/><circle class="art-dot" cx="322" cy="116" r="7"/><circle class="art-dot" cx="78" cy="206" r="7"/><circle class="art-dot" cx="322" cy="206" r="7"/><text class="art-text" x="200" y="148">AI</text>',
    '<path class="art-line" d="M55 35V235H350 M55 185H350 M55 135H350 M55 85H350" opacity=".5"/><path class="art-accent" d="M72 215 333 57"/><g class="art-dot"><circle cx="92" cy="188" r="6"/><circle cx="137" cy="196" r="6"/><circle cx="150" cy="151" r="6"/><circle cx="198" cy="150" r="6"/><circle cx="231" cy="103" r="6"/><circle cx="280" cy="107" r="6"/><circle cx="305" cy="70" r="6"/></g>',
    '<g class="art-line"><rect x="38" y="50" width="324" height="47"/><rect x="38" y="132" width="90" height="40"/><rect x="155" y="132" width="90" height="40"/><rect x="272" y="132" width="90" height="40"/><path d="M200 97V114H83V132 M200 114V132 M200 114H317V132 M83 172V205H317V172 M200 172V225"/></g><g class="art-text"><text x="200" y="79">Human language</text><text x="83" y="157">Human</text><text x="200" y="157">language</text><text x="317" y="157">.</text><text x="200" y="247">Meaning</text></g>',
    '<g class="art-line">'+[65,135,205].flatMap(y=>[45,105,165,225].map(z=>`<path d="M70 ${y}L200 ${z}L330 ${y}"/>`)).join('')+'</g><g class="art-dot">'+[65,135,205].map(y=>`<circle cx="70" cy="${y}" r="9"/><circle cx="330" cy="${y}" r="9"/>`).join('')+[45,105,165,225].map(y=>`<circle cx="200" cy="${y}" r="9"/>`).join('')+'</g>',
    '<g class="art-line"><rect x="40" y="55" width="70" height="45"/><rect x="165" y="55" width="70" height="45"/><rect x="290" y="55" width="70" height="45"/><rect x="90" y="175" width="95" height="50"/><rect x="215" y="175" width="95" height="50"/><path d="M75 100V135H325V100 M200 100V135 M137 135V175 M262 135V175"/></g><g class="art-text"><text x="75" y="83">Token</text><text x="200" y="83">Context</text><text x="325" y="83">Token</text><text x="137" y="205">Attention</text><text x="262" y="205">Output</text></g>',
    '<g class="art-line"><circle cx="200" cy="135" r="91"/><path d="M200 50V220 M90 135H310 M120 135L145 182 170 135 M230 135L255 182 280 135 M160 220H240"/></g><path class="art-accent" d="M143 72L200 50 257 72"/><g class="art-text"><text x="145" y="201">Fairness</text><text x="255" y="201">Privacy</text></g>'
  ];
  function updateArt(index) {
    art.innerHTML = diagrams[index]; // Trusted static SVG strings, never user input.
    art.classList.remove('art-drawn');
    requestAnimationFrame(() => art.classList.add('art-drawn'));
    document.querySelector('#art-index').textContent = `${String(index + 1).padStart(2, '0')} — 06`;
    document.querySelector('#art-title').textContent = pillars[index].querySelector('summary span:nth-child(2)').textContent;
  }
  pillars.forEach((pillar, index) => {
    pillar.addEventListener('toggle', () => {
      if (pillar.open) {
        pillars.forEach(other => { if (other !== pillar) other.open = false; });
        updateArt(index);
      }
    });
  });
  updateArt(0);
}

// 05. Career profiles. Descriptions live in HTML so they are easy to edit.
const careerButtons = [...document.querySelectorAll('.career-button')];
if (careerButtons.length) {
  const name = document.querySelector('#career-name');
  const description = document.querySelector('#career-description');
  const skills = document.querySelector('#career-skills');
  const count = document.querySelector('#career-count');
  let selected = 0;
  function selectCareer(index) {
    if (selected === index) return;
    selected = index;
    careerButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    const button = careerButtons[index];
    const content = button.nextElementSibling.querySelectorAll('p');
    name.textContent = button.querySelector('span:nth-child(2)').textContent;
    description.textContent = content[0].textContent;
    skills.textContent = content[1].textContent;
    count.textContent = `${String(index + 1).padStart(2, '0')} / 06`;
    if (!reducedMotion.matches && name.animate) [name, description, skills].forEach(element => element.animate([
      { opacity: .25, transform: 'translateX(5px)' }, { opacity: 1, transform: 'none' }
    ], { duration: 220, easing: 'ease-out' }));
  }
  careerButtons.forEach((button, index) => {
    button.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') selectCareer(index); });
    button.addEventListener('focus', () => selectCareer(index));
    button.addEventListener('click', () => selectCareer(index));
  });
}

// 06. Native modal dialog: focus trapping, Escape, and focus restoration.
const dialog = document.querySelector('#admission-dialog');
if (dialog && typeof dialog.showModal === 'function') {
  let opener = null;
  document.querySelectorAll('[data-admission]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault(); opener = link; dialog.showModal();
      dialog.querySelector('.dialog-close').focus();
    });
  });
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const box = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => { if (opener) opener.focus(); });
} else if (dialog) document.querySelector('#admission-info').style.display = 'block';
