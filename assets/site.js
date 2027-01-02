window.bmeSetFrame=function(u){var f=document.getElementById('modalIframe');try{f.contentWindow.location.replace(u?new URL(u,document.baseURI).href:'about:blank')}catch(e){f.src=u||''}};window.addEventListener('popstate',function(){var m=document.getElementById('docModal');if(m&&m.classList.contains('open')&&typeof closeModalNow==='function')closeModalNow()});window.bmeReaderUrl=function(u,t,prev){u=String(u||'');var drive=/drive\.google\.com\/file\/d\//.test(u),pdf=/^(?!https?:|\/\/)[^?#]*\.pdf(?:[?#].*)?$/i.test(u);if(!drive&&!pdf)return prev;return 'read/?v='+(window.BME_V||'')+'&u='+encodeURIComponent(pdf?new URL(u,document.baseURI).href:u)+'&t='+encodeURIComponent(t||'')};
window.BME_V="127af30b";window.BME_BASE="/";window.BME_BDAY=[[11,25,"Md. Mahmhdul Hasan"],[6,14,"Md. Abdullah Al Sohag"],[3,14,"Md. Ekramul Islam"],[2,5,"Md. Raihan Uddin Sojib"],[12,25,"Labib Rahman"],[2,7,"Md. Minhazur Rahman Mahim"],[3,24,"Md. Shidratul Muntaha"],[9,15,"S. M. Shahriar Shadhin"],[7,16,"Toufique Ahmed"],[11,7,"Unit Chakma Shuvro"],[1,29,"Nishad Al Hasan"],[10,25,"Moudud Ahmed"],[3,1,"Jerin Farhana"],[2,17,"Mst. Khadiza"],[11,12,"Mst. Ite Khatun"],[7,25,"Mahamuda Akter Mimi"],[11,11,"Sifat Jarin Raisa"],[4,13,"Sidratul Muntaha Tasmi"],[6,28,"Fatema Israt Mou"],[1,28,"Sreejoni Paul"],[7,17,"Mst. Nourin Akter Tushi"],[12,21,"Mst. Tasrin Sultana"],[3,24,"Mahamuda Akter Irin"],[12,7,"Tasnim Tabassum"],[4,7,"Tahira Tajmim"],[6,7,"Sakila Parvin"],[5,26,"Saraban Tohura"],[3,3,"Afsana Sultana"]];window.BME_MPA=true;window.BME_ROUTES={"home":"/","courses-overview":"/courses/","course-1101":"/courses/bme-1101/","course-1103":"/courses/bme-1103/","course-1105":"/courses/bme-1105/","course-1107":"/courses/bme-1107/","course-1109":"/courses/bme-1109/","course-1201":"/courses/bme-1201/","course-1203":"/courses/bme-1203/","course-1205":"/courses/bme-1205/","course-1207":"/courses/bme-1207/","course-1209":"/courses/bme-1209/","course-2101":"/courses/bme-2101/","course-2103":"/courses/bme-2103/","course-2105":"/courses/bme-2105/","course-2107":"/courses/bme-2107/","course-2109":"/courses/bme-2109/","course-2201":"/courses/bme-2201/","course-2203":"/courses/bme-2203/","course-2205":"/courses/bme-2205/","course-2207":"/courses/bme-2207/","course-2209":"/courses/bme-2209/","course-3101":"/courses/bme-3101/","course-3103":"/courses/bme-3103/","course-3105":"/courses/bme-3105/","course-3107":"/courses/bme-3107/","course-3109":"/courses/bme-3109/","questions-overview":"/questions/","q-bme11":"/questions/bme11/","q-bme12":"/questions/bme12/","q-bme21":"/questions/bme21/","q-bme22":"/questions/bme22/","q-bme31":"/questions/bme31/","q-bme32":"/questions/bme32/","q-retake":"/retake/","teachers":"/teachers/","gallery":"/gallery/","syllabus":"/syllabus/","important-files":"/files/","course-3201":"/courses/bme-3201/","course-3203":"/courses/bme-3203/","course-3205":"/courses/bme-3205/","course-3207":"/courses/bme-3207/","course-3209":"/courses/bme-3209/"};
(function(){var h=location.hash.slice(1);if(h&&BME_ROUTES[h])location.replace(BME_ROUTES[h])})();
var ANNOUNCEMENT = ``;

// ══════════════════════════════════════════════
// COURSE DATA
// ══════════════════════════════════════════════
const COURSES = {
  '1103': { code:'BME-1103', sem:'1st Year, 1st Semester', title:'Electrical Fundamentals for Biomedical Engineering', teacher:'', chapters:[] },
  '1105': { code:'BME-1105', sem:'1st Year, 1st Semester', title:'Physical and Inorganic Chemistry', teacher:'', chapters:[] },
  '1107': { code:'BME-1107', sem:'1st Year, 1st Semester', title:'Applied Mathematics', teacher:'', chapters:[] },
  '1109': { code:'HUM-1109', sem:'1st Year, 1st Semester', title:'Communicative Skills', teacher:'', chapters:[] },
  '1201': { code:'BME-1201', sem:'1st Year, 2nd Semester', title:'Electronics', teacher:'', chapters:[] },
  '1203': { code:'BME-1203', sem:'1st Year, 2nd Semester', title:'Biochemistry', teacher:'', chapters:[] },
  '1205': { code:'BME-1205', sem:'1st Year, 2nd Semester', title:'Basic Computer and Information Technology', teacher:'', chapters:[] },
  '1207': { code:'BME-1207', sem:'1st Year, 2nd Semester', title:'Mathematics for Engineering', teacher:'', chapters:[] },
  '1209': { code:'BME-1209', sem:'1st Year, 2nd Semester', title:'Sociology and Economics', teacher:'', chapters:[] },
  '2101': { code:'BME-2101', sem:'2nd Year, 1st Semester', title:'Human Anatomy and Physiology', teacher:'', chapters:[] },
  '2103': { code:'BME-2103', sem:'2nd Year, 1st Semester', title:'Digital Electronics', teacher:'', chapters:[] },
  '2105': { code:'BME-2105', sem:'2nd Year, 1st Semester', title:'Programming Concepts and Python', teacher:'', chapters:[] },
  '2107': { code:'BME-2107', sem:'2nd Year, 1st Semester', title:'Waves and Oscillations, Optics and Thermal Physics', teacher:'', chapters:[] },
  '2109': { code:'BME-2109', sem:'2nd Year, 1st Semester', title:'Managerial and Financial Accounting', teacher:'', chapters:[] },
  '2201': { code:'BME-2201', sem:'2nd Year, 2nd Semester', title:'Structure and Properties of Biomaterials', teacher:'', chapters:[] },
  '2203': { code:'BME-2203', sem:'2nd Year, 2nd Semester', title:'Signal and Systems', teacher:'', chapters:[] },
  '2205': { code:'BME-2205', sem:'2nd Year, 2nd Semester', title:'Cell and Tissue Engineering', teacher:'', chapters:[] },
  '2207': { code:'BME-2207', sem:'2nd Year, 2nd Semester', title:'Biostatistics', teacher:'', chapters:[] },
  '2209': { code:'BME-2209', sem:'2nd Year, 2nd Semester', title:'Communication Engineering', teacher:'', chapters:[] },
  '3101': { code:'BME-3101', sem:'3rd Year, 1st Semester (Running)', title:'Biomedical Instrumentation and Diagnostics', teacher:'', chapters:[] },
  '3103': { code:'BME-3103', sem:'3rd Year, 1st Semester (Running)', title:'Bio-Signal Processing', teacher:'', chapters:[] },
  '3105': { code:'BME-3105', sem:'3rd Year, 1st Semester (Running)', title:'Networking and Information System in Medicine', teacher:'', chapters:[] },
  '3107': { code:'BME-3107', sem:'3rd Year, 1st Semester (Running)', title:'Transducer and Sensors for Medical Applications', teacher:'', chapters:[] },
  '3109': { code:'BME-3109', sem:'3rd Year, 1st Semester (Running)', title:'Physiological Control Systems', teacher:'', chapters:[] },
};

// ══════════════════════════════════════════════
// ROUTING
// ══════════════════════════════════════════════
function navigate(page) {
  if (window.BME_MPA && BME_ROUTES[page]) { location.href = BME_ROUTES[page]; return; }
  document.querySelectorAll('.nav-dropdown-menu').forEach(function(m){ m.classList.remove('open'); });
  window.location.hash = page;
}

function handleRoute() {
  if (window.BME_MPA) return;
  const hash = window.location.hash.slice(1) || 'home';

  // STEP 1: Hide all pages first
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn[data-page]').forEach(b => b.classList.remove('active'));

  // STEP 2: Show target page
  const target = document.getElementById('page-' + hash) || document.getElementById('page-home');
  if (target) target.classList.add('active');

  // STEP 3: Force scroll to top — multiple methods for cross-browser
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

  // STEP 4: Repeat after browser paint (mobile Safari needs this)
  requestAnimationFrame(function() {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  });

  updateMeta(hash);
  if (typeof fixNavHeight === 'function') fixNavHeight();
}

window.addEventListener('hashchange', handleRoute);
window.addEventListener('load', handleRoute);

// ══════════════════════════════════════════════
// DOCUMENT VIEWER
// ══════════════════════════════════════════════
function openDoc(url, title) {
  document.getElementById('modalTitle').textContent = title || 'Document';
  bmeSetFrame('');
  document.getElementById('modalLoading').style.display = 'flex';
  document.getElementById('modalIframe').style.display = 'none';
  
  // Convert drive link to preview
  let previewUrl = url;
  if (url.includes('drive.google.com/file/d/') && !url.includes('/preview')) {
    const fileId = url.match(/\/d\/([^/]+)/)?.[1];
    if (fileId) previewUrl = `https://drive.google.com/file/d/${fileId}/preview`;
  }
  // For already preview links, use as-is
  
  document.getElementById('modalOpenLink').href = url.indexOf('drive.google.com') > -1 ? url.replace('/preview','').replace('/view','') + '/view?usp=drive_link' : url; document.getElementById('modalOpenLink').textContent = url.indexOf('drive.google.com') > -1 ? '↗ Open in Drive' : '↗ Open PDF';
  bmeSetFrame(window.bmeReaderUrl ? bmeReaderUrl(url, title, previewUrl) : previewUrl);
  document.getElementById('docModal').classList.add('open');
  document.body.style.overflow = 'hidden';
  if (window.BME_MPA && !(history.state && history.state.bmeDoc)) { try { history.pushState({bmeDoc:1}, ''); } catch(e) {} }
}

function hideModalLoading() {
  document.getElementById('modalLoading').style.display = 'none';
  document.getElementById('modalIframe').style.display = 'block';
}

function closeModal() {
  if (window.BME_MPA && history.state && history.state.bmeDoc) { history.back(); return; }
  closeModalNow();
}
function closeModalNow() {
  document.getElementById('docModal').classList.remove('open');
  bmeSetFrame('');
  document.body.style.overflow = '';
}

document.getElementById('docModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeModal();
});

// ══════════════════════════════════════════════
// CHAPTER ACCORDION
// ══════════════════════════════════════════════
function toggleChapter(header) {
  const block = header.parentElement;
  block.classList.toggle('open');
}

// ══════════════════════════════════════════════
// MOBILE MENU
// ══════════════════════════════════════════════
function toggleMobileMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}
function closeMobileMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
}

// ══════════════════════════════════════════════
// PARTICLES
// ══════════════════════════════════════════════
(function createParticles() { if (window.BME_MPA) return;
  const container = document.getElementById('particles');
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      animation-duration: ${8 + Math.random() * 12}s;
      animation-delay: ${Math.random() * 10}s;
      width: ${1 + Math.random() * 3}px;
      height: ${1 + Math.random() * 3}px;
      background: ${Math.random() > 0.5 ? 'var(--accent)' : 'var(--accent2)'};
    `;
    container.appendChild(p);
  }
})();



// ── PER-PAGE META / LINK PREVIEW ──
const PAGE_META = {};
function updateMeta(page) {
  const m = PAGE_META[page] || PAGE_META['home'];
  const baseUrl = window.location.origin + window.location.pathname;
  const url = baseUrl + '#' + page;
  document.title = m.title;
  const setMeta = (id, val) => { const el = document.getElementById(id); if(el) el.setAttribute('content', val); };
  setMeta('og-title', m.title);
  setMeta('og-desc', m.desc);
  setMeta('og-url', url);
  setMeta('tw-title', m.title);
  setMeta('tw-desc', m.desc);
  // Update canonical URL for better sharing
  let canon = document.getElementById('canonical-link');
  if(!canon){ canon = document.createElement('link'); canon.rel='canonical'; canon.id='canonical-link'; document.head.appendChild(canon); }
  canon.href = url;
}


// ── NAV SEMESTER ACCORDION (desktop) ──
function toggleNavSem(btn) {
  const group = btn.parentElement;
  group.classList.toggle('open');
}

// ── NAV DROPDOWN TOGGLE (click-based) ──
function toggleNavDrop(btn) {
  var menu = btn.nextElementSibling;
  var isOpen = menu.classList.contains('open');
  document.querySelectorAll('.nav-dropdown-menu').forEach(function(m){ m.classList.remove('open'); });
  if (!isOpen) menu.classList.add('open');
}
document.addEventListener('click', function(e) {
  if (!e.target.closest('.nav-dropdown')) {
    document.querySelectorAll('.nav-dropdown-menu').forEach(function(m){ m.classList.remove('open'); });
  }
});

// ── MOBILE SEMESTER ACCORDION ──
function toggleMobSem(btn) {
  const group = btn.parentElement;
  group.classList.toggle('open');
}

// ── MOBILE QUESTIONS ACCORDION ──
function toggleMobQ(btn) {
  const group = btn.parentElement;
  group.classList.toggle('open');
}

// ── SEMESTER ACCORDION ──
function toggleSem(header) {
  const block = header.parentElement;
  block.classList.toggle('open');
}


// ── GALLERY ──
function openGallery(src, cap) {
  document.getElementById('galleryLightboxImg').src = src;
  document.getElementById('galleryLightboxCap').textContent = cap || '';
  document.getElementById('galleryLightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function toggleGalleryGrid(btn){
  var grid=document.querySelector('.gallery-grid-inner');
  if(!grid)return;
  var open=grid.style.display!=='none';
  grid.style.display=open?'none':'grid';
  var count=document.querySelectorAll('.gallery-grid-inner .gallery-item').length;
  btn.textContent=open?'📷 Show All Photos ('+count+')':'🔼 Hide Photos';
}
function closeGallery() {
  document.getElementById('galleryLightbox').classList.remove('open');
  document.getElementById('galleryLightboxImg').src = '';
  document.body.style.overflow = '';
}

// ── THEME SWITCHER ──
function toggleTheme() {
  const root = document.documentElement;
  const isLight = root.getAttribute('data-theme') === 'light';
  root.setAttribute('data-theme', isLight ? 'dark' : 'light');
  document.getElementById('themeSwitchBtn').textContent = isLight ? '🌙' : '☀️';
  try { localStorage.setItem('bme6_theme', isLight ? 'dark' : 'light'); } catch(e){}
}
// Load saved theme (light is the default)
(function(){
  try {
    const saved = localStorage.getItem('bme6_theme');
    const btn = document.getElementById('themeSwitchBtn');
    if(saved === 'dark'){
      document.documentElement.setAttribute('data-theme','dark');
      if(btn) btn.textContent = '🌙';
    } else {
      document.documentElement.setAttribute('data-theme','light');
      if(btn) btn.textContent = '☀️';
    }
  } catch(e){}
})();


// ╔══════════════════════════════════════════════════════════════════╗
// ║           ★  MASTER DATA — EDIT HERE ONLY  ★                   ║
// ║  Add semester → SEMESTERS array                                  ║
// ║  Add course   → courses[] of that semester                       ║
// ║  Change current semester → CURRENT_SEM_ID                       ║
// ╚══════════════════════════════════════════════════════════════════╝

const CURRENT_SEM_ID = 'bme32'; // ← change this only

const SEMESTERS = [];

const QUESTIONS_DATA = [];

const RETAKE_QUESTIONS = [];

const GALLERY_DATA = [];

// ── SLIDESHOW ENGINE ──────────────────────────
var _slideIdx = 0, _slidePaused = false, _slideTimer = null;
var SLIDE_INTERVAL = 1500;

var _ANIMS = ['fade','slide-left','slide-right','zoom-in','zoom-out','flip-x'];
var _animIdx = 0;

function getSlides(){ return document.querySelectorAll('.slideshow-slide'); }

function goToSlide(n){
  var s = getSlides();
  if (!s.length) return;
  var prev = _slideIdx;
  _slideIdx = ((n % s.length) + s.length) % s.length;
  if (prev === _slideIdx) return;

  var anim = _ANIMS[_animIdx % _ANIMS.length];
  _animIdx++;

  // remove active from all
  s.forEach(function(sl){ sl.classList.remove('active','ss-exit'); sl.removeAttribute('data-anim'); });

  var leaving = s[prev];
  var entering = s[_slideIdx];

  leaving.setAttribute('data-anim', anim);
  leaving.classList.add('ss-exit');
  entering.setAttribute('data-anim', anim);
  entering.classList.add('active');

  setTimeout(function(){ leaving.classList.remove('ss-exit'); leaving.removeAttribute('data-anim'); }, 650);

  document.querySelectorAll('.slideshow-dot').forEach(function(d,i){ d.classList.toggle('active', i===_slideIdx); });
  updateSlideCounter();
}

function slideshowNext(){ goToSlide(_slideIdx+1); }
function slideshowPrev(){ goToSlide(_slideIdx-1); }
function updateSlideCounter(){ var el=document.getElementById('slideCounter'); var s=getSlides(); if(el&&s.length) el.textContent=(_slideIdx+1)+' / '+s.length; }
function startAutoplay(){ clearInterval(_slideTimer); if(!_slidePaused) _slideTimer=setInterval(slideshowNext,SLIDE_INTERVAL); }
function togglePause(){
  _slidePaused=!_slidePaused;
  var btn=document.getElementById('pauseBtn');
  if(_slidePaused){ clearInterval(_slideTimer); if(btn)btn.innerHTML='&#9654; Play'; }
  else { startAutoplay(); if(btn)btn.innerHTML='&#9208; Pause'; }
}
(function(){
  var sw=document.getElementById('gallerySlideshow');
  if(sw){
    sw.addEventListener('click',function(e){ if(!e.target.closest('button')) togglePause(); });
  }
})();
function openGallery(src,cap){ document.getElementById('galleryLightboxImg').src=src; document.getElementById('galleryLightboxCap').textContent=cap||''; document.getElementById('galleryLightbox').classList.add('open'); document.body.style.overflow='hidden'; }

// ══ AUTO-RENDER ═══════════════════════════════════════════════════
(function(){try{updateSlideCounter();startAutoplay();}catch(e){}})();


function toggleGalleryGrid(btn){
  var grid=document.querySelector('.gallery-grid-inner');
  if(!grid)return;
  var open=grid.style.display!=='none';
  grid.style.display=open?'none':'grid';
  var count=document.querySelectorAll('.gallery-grid-inner .gallery-item').length;
  btn.textContent=open?'📷 Show All Photos ('+count+')':'🔼 Hide Photos';
}
function closeGallery(){ document.getElementById('galleryLightbox').classList.remove('open'); document.getElementById('galleryLightboxImg').src=''; document.body.style.overflow=''; }



var PAGE_NOTES = {};

(function(){if(window._bmeRt)return;window._bmeRt=true;if(typeof ANNOUNCEMENT!=="undefined"&&ANNOUNCEMENT&&ANNOUNCEMENT.trim()){var bar=document.createElement("div");bar.id="ann-banner";bar.style.cssText="position:fixed;top:var(--nav-h,64px);left:0;right:0;background:linear-gradient(90deg,rgba(0,200,255,.18),rgba(0,255,157,.12));border-bottom:1px solid rgba(0,200,255,.25);padding:7px 16px;font-size:.78rem;color:#00c8ff;z-index:998;overflow:hidden;";var inner=document.createElement("div");inner.style.cssText="display:inline-block;white-space:nowrap;animation:annScroll 25s linear infinite;padding-left:100%;";inner.textContent="📢  "+ANNOUNCEMENT+"   ";if(!document.getElementById("ann-style")){var st=document.createElement("style");st.id="ann-style";st.textContent="@keyframes annScroll{0%{transform:translateX(0)}100%{transform:translateX(-200%)}}";document.head.appendChild(st);}bar.appendChild(inner);document.body.appendChild(bar);var app=document.getElementById("app");if(app)app.style.paddingTop=(parseInt(getComputedStyle(app).paddingTop)||64)+34+"px";}if(typeof PAGE_NOTES==="object"&&PAGE_NOTES){function _sn(){if(window.BME_MPA)return;var old=document.getElementById("_pnote");if(old)old.remove();var hash=(window.location.hash||"#home").slice(1)||"home";var note=PAGE_NOTES[hash];if(!note||!note.trim())return;var div=document.createElement("div");div.id="_pnote";div.style.cssText="margin:12px auto;max-width:1100px;padding:10px 16px;background:rgba(255,209,102,.09);border:1px solid rgba(255,209,102,.25);border-radius:8px;font-size:.8rem;color:#ffd166;line-height:1.6;";div.innerHTML="📝 <strong>Note:</strong> "+note.replace(/\n/g,"<br>");var tgt=document.getElementById("page-"+hash);if(tgt)tgt.insertAdjacentElement("afterbegin",div);}window.addEventListener("hashchange",_sn);window.addEventListener("load",_sn);_sn();}})();


/* BME6 visual effects — runtime only, injects no saved markup */
(function(){
 var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
 /* 1. hero canvas: ECG trace, DNA helix, drifting cells */
 var hero=$('.hero');
 if(hero&&!RM){
  var cv=document.createElement('canvas');cv.className='fx-canvas';hero.insertBefore(cv,hero.firstChild);
  var cx=cv.getContext('2d'),W=0,H=0,D=Math.min(devicePixelRatio||1,1.5),t0=performance.now(),vis=true,cells=[],trace=[];
  function size(){W=hero.clientWidth;H=hero.clientHeight;cv.width=W*D;cv.height=H*D;cx.setTransform(D,0,0,D,0,0);
   cells=[];for(var i=0;i<Math.round(W/110);i++)cells.push({x:Math.random()*W,y:Math.random()*H,r:6+Math.random()*16,s:.1+Math.random()*.3,p:Math.random()*6})}
  function beat(x){var m=x%260;if(m<30)return 0;if(m<50)return Math.sin((m-30)/20*Math.PI)*-6;if(m<80)return 0;if(m<90)return (m-80)*1.2;if(m<100)return -(100-m)*0+(-(m-90)*9+12);if(m<112)return (m-100)*7.5-78;if(m<130)return (130-m)*.3;if(m<170)return Math.sin((m-130)/40*Math.PI)*-14;return 0}
  function draw(now){
   if(!vis||now-(window.__fxL||0)<30){requestAnimationFrame(draw);return}window.__fxL=now;
   var t=(now-t0)/1000;cx.clearRect(0,0,W,H);var L=document.documentElement.getAttribute('data-theme')==='light',P=L?{cs:'rgba(14,124,134,.26)',cf:'rgba(179,32,47,.14)',s0:'rgba(14,124,134,.8)',s1:'rgba(179,32,47,.7)',r:'rgba(10,31,60,',d0:'rgba(14,124,134,.95)',d1:'rgba(179,32,47,.9)',t:'14,124,134',c:'179,32,47',sh:'rgba(14,124,134,.25)'}:{cs:'rgba(143,227,218,.16)',cf:'rgba(229,72,77,.14)',s0:'rgba(143,227,218,.55)',s1:'rgba(229,72,77,.5)',r:'rgba(255,255,255,',d0:'rgba(143,227,218,.9)',d1:'rgba(229,72,77,.85)',t:'43,179,166',c:'229,72,77',sh:'rgba(43,179,166,.6)'};
   cells.forEach(function(c){var y=(c.y-t*c.s*40+H*2)%(H+40)-20,x=c.x+Math.sin(t*c.s+c.p)*14;
    cx.beginPath();cx.arc(x,y,c.r,0,6.283);cx.strokeStyle=P.cs;cx.lineWidth=1.2;cx.stroke();
    cx.beginPath();cx.arc(x+c.r*.25,y-c.r*.15,c.r*.34,0,6.283);cx.fillStyle=P.cf;cx.fill()});
   cx.globalAlpha=W>820?1:.28;var hx=W>820?W*.8:W*.86,hh=Math.min(H*.78,520),top=(H-hh)/2,n=26;
   for(var s=0;s<2;s++){cx.beginPath();for(var i=0;i<=n;i++){var u=i/n,y=top+u*hh,ph=u*9+t*1.1+s*Math.PI,x=hx+Math.sin(ph)*58;
     i?cx.lineTo(x,y):cx.moveTo(x,y)}cx.strokeStyle=s?P.s1:P.s0;cx.lineWidth=2;cx.stroke()}
   for(var i=0;i<=n;i+=1){var u=i/n,y=top+u*hh,ph=u*9+t*1.1,a=Math.sin(ph)*58,b=Math.sin(ph+Math.PI)*58,dp=Math.cos(ph);
    cx.strokeStyle=P.r+(.08+Math.abs(dp)*.12+(L?.08:0))+')';cx.lineWidth=1;cx.beginPath();cx.moveTo(hx+a,y);cx.lineTo(hx+b,y);cx.stroke();
    cx.fillStyle=dp>0?P.d0:P.d1;cx.beginPath();cx.arc(hx+a,y,2.6+dp*1.2,0,6.283);cx.fill()}
   cx.globalAlpha=1;var dt=Math.min(.05,(now-(window.__fxT||now))/1000);window.__fxT=now;window.__fxOff=(window.__fxOff||0)+120*dt*(1+(window.__fxBoost||0));var by=H-62,off=window.__fxOff,g=cx.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba('+P.t+',0)');g.addColorStop(.35,'rgba('+P.t+',.9)');g.addColorStop(.85,'rgba('+P.c+',1)');g.addColorStop(1,'rgba('+P.c+',0)');
   cx.beginPath();for(var x=0;x<=W;x+=5){var yy=by+beat(x+off);x?cx.lineTo(x,yy):cx.moveTo(x,yy)}
   cx.strokeStyle=g;cx.lineWidth=2;cx.globalAlpha=.2;cx.lineWidth=7;cx.stroke();cx.globalAlpha=1;cx.lineWidth=2;cx.stroke();
   requestAnimationFrame(draw)}
  size();addEventListener('resize',size);setTimeout(function(){requestAnimationFrame(draw)},700);
  if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting&&!document.hidden}).observe(hero);
  document.addEventListener('visibilitychange',function(){vis=!document.hidden});
 }
 /* 2. click bursts: biomedical glyphs */
 var G=['<path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3 5.5 6.2 5.5c2 0 3.3 1.1 3.8 2 .5-.9 1.8-2 3.8-2 3.2 0 5 3.1 3.7 6.3C19.5 16.4 12 21 12 21z" fill="#E5484D"/>',
  '<path d="M6 3c0 6 12 6 12 12M18 3c0 6-12 6-12 12M7 6h10M7 12h10M7 18h10" stroke="#2BB3A6" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
  '<circle cx="12" cy="12" r="9" fill="none" stroke="#2BB3A6" stroke-width="1.8"/><circle cx="14" cy="10" r="3.4" fill="#E5484D"/>',
  '<path d="M2 12h5l2-6 3 12 2-8 2 2h6" stroke="#E5484D" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  '<circle cx="12" cy="12" r="3" fill="#2BB3A6"/><path d="M12 9V3M14.6 13.5l5 3M9.4 13.5l-5 3" stroke="#2BB3A6" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="3" r="2" fill="#E5484D"/><circle cx="19.6" cy="16.5" r="2" fill="#E5484D"/><circle cx="4.4" cy="16.5" r="2" fill="#E5484D"/>'];
 if(!RM&&document.body.animate)document.addEventListener('click',function(e){
  var b=document.createElement('div');b.className='fx-burst';b.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';
  var r=document.createElement('div');r.className='fx-ring';b.appendChild(r);
  r.animate([{transform:'scale(1)',opacity:.9},{transform:'scale(7)',opacity:0}],{duration:650,easing:'ease-out'});
  for(var i=0;i<6;i++){var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.innerHTML=G[Math.floor(Math.random()*G.length)];
   var a=Math.random()*6.283,d=34+Math.random()*44;b.appendChild(s);
   s.animate([{transform:'translate(0,0) scale(.3) rotate(0)',opacity:1},{transform:'translate('+Math.cos(a)*d+'px,'+(Math.sin(a)*d-20)+'px) scale(1.05) rotate('+(Math.random()*160-80)+'deg)',opacity:1,offset:.6},{transform:'translate('+Math.cos(a)*d*1.2+'px,'+(Math.sin(a)*d*1.2+16)+'px) scale(.6)',opacity:0}],{duration:820+Math.random()*260,easing:'cubic-bezier(.2,.7,.2,1)'})}
  document.body.appendChild(b);setTimeout(function(){b.remove()},1200)},true);
 /* 3. scroll reveal + count-up */
 var SEL='.card,.teacher-card,.file-card,.syl-card,.qcard,.section-title,.section-subtitle,.stat-card,.sem-acc-block,.gallery-slideshow-wrap,.q-section-title,.chapter-block,.info-banner';
 var io='IntersectionObserver' in window&&!RM?new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);count(x.target)}})},{threshold:.08,rootMargin:'0px 0px -4% 0px'}):null;
 function count(el){var n=$('.stat-num',el);if(!n||n.dataset.fx||RM)return;var v=n.textContent.trim();if(!/^\d+$/.test(v))return;n.dataset.fx=1;var end=+v,s=performance.now();
  (function f(now){var p=Math.min((now-s)/1100,1);n.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f);else n.textContent=end})(s)}
 function scan(){if(!io)return;$$(SEL).forEach(function(el,i){if(el.dataset.fxr)return;el.dataset.fxr=1;el.classList.add('fx-reveal');el.style.setProperty('--d',((i%6)*70)+'ms');io.observe(el)})}
 scan();var _n=window.navigate;if(typeof _n==='function')window.navigate=function(){var r=_n.apply(this,arguments);setTimeout(scan,60);return r};
 addEventListener('hashchange',function(){setTimeout(scan,80)});
 document.addEventListener('click',function(){setTimeout(scan,120)});
 /* 4. scroll progress + nav shadow */
 var pr=document.createElement('div');pr.id='fxProg';document.body.appendChild(pr);var nv=$('nav');
 addEventListener('scroll',function(){var h=document.documentElement,m=h.scrollHeight-h.clientHeight;pr.style.width=(m>0?h.scrollTop/m*100:0)+'%';if(nv)nv.classList.toggle('fx-scrolled',h.scrollTop>8)},{passive:true});
})();

(function(){if(!window.BME_MPA)return;var data=null,ov,inp,lst,sel=0,res=[];
function load(){if(data)return Promise.resolve();return fetch('assets/search.json?v='+(window.BME_V||'')).then(function(r){return r.json()}).then(function(j){data=j}).catch(function(){data=[]})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function run(){var q=inp.value.trim().toLowerCase();if(!q){lst.innerHTML='<div class="fxs-empty">Type a course, lecture, teacher or question…</div>';res=[];pres=[];return}
 var tk=q.split(/\s+/);res=data.filter(function(it){return tk.every(function(t){return it.s.indexOf(t)>-1})}).map(function(it){var tl=it.t.toLowerCase(),sc=0;if(tl.indexOf(q)>-1)sc+=10;tk.forEach(function(t){if(tl.indexOf(t)>-1)sc+=3});if(/^Course/.test(it.k))sc+=1;return{it:it,sc:sc}}).sort(function(a,b){return b.sc-a.sc}).slice(0,12).map(function(r){return r.it});sel=0;pres=[];draw();var qq=q;if(qq.length>=3)pdfq(qq).then(function(r){if(inp.value.trim().toLowerCase()===qq){pres=r;draw()}})}
function draw(){var all=res.concat(pres);if(!all.length&&inp.value.trim()){lst.innerHTML='<div class="fxs-empty">No results found</div>';return}lst.innerHTML=all.map(function(r,i){return'<a href="'+esc(r.u)+'" class="'+(i===sel?'on':'')+'"><b>'+esc(r.t)+'</b><small>'+esc(r.k)+'</small></a>'}).join('')}
var pres=[],PXS=null,PXQ=0;
function loadPx(){if(PXS)return PXS;var B=window.BME_BASE||'/',V=window.BME_V||'';return PXS=Promise.all([fetch(B+'assets/pdfsearch.json?v='+V).then(function(r){return r.json()}),fetch(B+'assets/docs.json?v='+V).then(function(r){return r.json()})]).then(function(a){return{i:a[0],d:a[1]}}).catch(function(){return{i:{d:[],t:{}},d:{}}})}
function pdfq(q){var tk=q.toLowerCase().match(/[a-z0-9ঀ-৿]{3,}/g)||[];if(!tk.length)return Promise.resolve([]);return loadPx().then(function(px){var N=px.i.d.length||1,sc={},ht={};tk.forEach(function(t){var p=px.i.t[t];if(!p)return;var idf=Math.log(1+N/(p.length/2));for(var k=0;k<p.length;k+=2){sc[p[k]]=(sc[p[k]]||0)+p[k+1]*idf;ht[p[k]]=(ht[p[k]]||0)+1}});
 var ks=Object.keys(sc),and=ks.filter(function(d){return ht[d]===tk.length});if(and.length)ks=and;ks.sort(function(a,b){return sc[b]-sc[a]});var B=window.BME_BASE||'/';
 return ks.slice(0,8).map(function(d){var id=px.i.d[d],e=px.d[id]||{},t=e.k==='book'?(e.t||'Book'):((e.ln||'')+(e.lt?' — '+e.lt:''))||'PDF';return{t:t,k:'In PDF · '+(e.c||'')+(e.ct?' '+e.ct:''),u:B+'read/?u='+encodeURIComponent('https://drive.google.com/file/d/'+id+'/view')+'&t='+encodeURIComponent(t)+'&q='+encodeURIComponent(q)}})})}
function open(){if(!ov)build();ov.classList.add('open');try{window.goatcounter&&window.goatcounter.count&&window.goatcounter.count({path:'click/search-open',title:'Search opened',event:true})}catch(er){}load().then(function(){run()});setTimeout(function(){inp.focus()},30)}
function close(){if(ov)ov.classList.remove('open')}
function build(){ov=document.createElement('div');ov.id='fxSearch';ov.innerHTML='<div class="fxs-box" role="dialog" aria-label="Search"><div class="fxs-top"><span>🔍</span><input type="search" placeholder="Search courses, lectures, teachers, questions…" autocomplete="off"><button type="button" aria-label="Close">✕</button></div><div class="fxs-list"></div><div class="fxs-hint">↑↓ to move · Enter to open · Esc to close</div></div>';document.body.appendChild(ov);
 inp=ov.querySelector('input');lst=ov.querySelector('.fxs-list');ov.addEventListener('click',function(e){if(e.target===ov||e.target.tagName==='BUTTON')close()});inp.addEventListener('input',run);
 inp.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){sel=Math.min(sel+1,res.concat(pres).length-1);draw();e.preventDefault()}else if(e.key==='ArrowUp'){sel=Math.max(sel-1,0);draw();e.preventDefault()}else if(e.key==='Enter'&&res.concat(pres)[sel]){location.href=res.concat(pres)[sel].u}})}
var tb=document.getElementById('themeSwitchBtn');if(tb){var b=document.createElement('button');b.id='fxSearchBtn';b.type='button';b.title='Search (/)';b.setAttribute('aria-label','Search');b.textContent='🔍';b.addEventListener('click',open);tb.parentNode.insertBefore(b,tb)}
document.addEventListener('keydown',function(e){var t=(e.target.tagName||'');if(e.key==='Escape')close();else if((e.key==='/'&&!/INPUT|TEXTAREA/.test(t))||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){e.preventDefault();open()}});
})();
(function(){if(!window.BME_MPA)return;var last=window.scrollY||0,v=0,run=false;window.__fxBoost=0;
function decay(){v*=.93;if(v<.02){v=0;run=false}window.__fxBoost=v;if(run)requestAnimationFrame(decay)}
addEventListener('scroll',function(){var y=window.scrollY||0;v=Math.min(5,v+Math.abs(y-last)/90);last=y;if(!run){run=true;requestAnimationFrame(decay)}},{passive:true})})();
window.BL=window.BL||(function(){
function get(){try{return JSON.parse(localStorage.getItem('bmeLib')||'{}')}catch(e){return{}}}
function set(o){try{localStorage.setItem('bmeLib',JSON.stringify(o))}catch(e){}}
function did(u){var s=String(u||''),m=s.match(/\/d\/([\w-]{10,})/)||s.match(/[?&]id=([\w-]{10,})/);return m?m[1]:''}
return{get:get,set:set,did:did,
 mark:function(id,info){var o=get(),t=Date.now();o.read=o.read||{};o.read[id]=Object.assign({},o.read[id]||{},info,{ts:t});o.last=Object.assign({id:id},info,{ts:t});
  var ks=Object.keys(o.read);if(ks.length>600){ks.sort(function(a,b){return o.read[a].ts-o.read[b].ts}).slice(0,ks.length-600).forEach(function(k){delete o.read[k]})}set(o)},
 isSaved:function(id){var o=get();return !!(o.saved&&o.saved[id])},
 toggle:function(id,info){var o=get();o.saved=o.saved||{};if(o.saved[id])delete o.saved[id];else o.saved[id]=Object.assign({},info,{ts:Date.now()});set(o);return !!o.saved[id]},
 setOff:function(id,info){var o=get();o.off=o.off||{};if(info)o.off[id]=info;else delete o.off[id];set(o)},
 clear:function(){try{localStorage.removeItem('bmeLib')}catch(e){}}}})();

/* ═══ My Library on the site, install button, service worker ═══ */
(function(){if(!window.BME_MPA||!window.BL)return;var B=window.BME_BASE||'/',p=location.pathname;
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function rurl(e){return B+'read/?u='+encodeURIComponent(e.u||'')+'&t='+encodeURIComponent(e.t||'')}
var docs=null;function D(){return docs||(docs=fetch(B+'assets/docs.json?v='+(window.BME_V||'')).then(function(r){return r.json()}).catch(function(){return{}}))}
[].forEach.call(document.querySelectorAll('.fx-year'),function(x){x.textContent=new Date().getFullYear()});
/* home: continue reading */
if(p===B||p===B+'index.html'){var o=BL.get(),l=o.last,sec=document.querySelector('#page-home .section');
 if(l&&l.u&&sec){var n=document.createElement('div');n.className='section fx-cont';n.innerHTML='<div class="fx-cc"><div class="fx-cm"><div class="fx-ck">Continue reading</div><div class="fx-ct">'+esc(l.t)+'</div><div class="fx-cs">'+(l.c?esc(l.c)+(l.ct?' · '+esc(l.ct):''):'')+'</div></div><div class="fx-ca"><a class="fx-cb" href="'+esc(rurl(l))+'">Resume →</a><a class="fx-cl" href="'+B+'library/">My Library</a></div></div>';sec.parentNode.insertBefore(n,sec)}}
/* course page: progress bar + stars */
var m=p.match(/\/courses\/bme-(\d+)\/?$/);
if(m){D().then(function(d){var rd=BL.get().read||{},num=m[1],ids=Object.keys(d).filter(function(k){return d[k].k==='lecture'&&String(d[k].c).slice(-4)===num}),done=ids.filter(function(k){return rd[k]}).length,hero=document.querySelector('.course-hero-inner');
 if(hero&&ids.length){var b=document.createElement('div');b.className='fx-prog';b.innerHTML='<div class="fx-pl"><span>📚 '+done+' of '+ids.length+' lectures opened</span><a href="'+B+'library/">My Library</a></div><div class="fx-pb"><i style="width:'+(done/ids.length*100)+'%"></i></div>';hero.appendChild(b)}
 Array.prototype.forEach.call(document.querySelectorAll('.lecture-row'),function(row){var vb=row.querySelector('[onclick*="openDoc("]');if(!vb||row.querySelector('.fx-star'))return;var mm=(vb.getAttribute('onclick')||'').match(/openDoc\(['"]([^'"]+)['"]/);if(!mm)return;var u=mm[1],id=BL.did(u),e=d[id];if(!id)return;
  var info={t:e?((e.ln||'')+(e.lt?' — '+e.lt:'')):'Lecture',u:u,c:e&&e.c,ct:e&&e.ct,k:'lecture'};if(rd[id])row.classList.add('fx-isread');
  var s=document.createElement('button');s.type='button';s.className='fx-star';s.setAttribute('aria-label','Save to My Library');s.textContent=BL.isSaved(id)?'★':'☆';s.onclick=function(ev){ev.stopPropagation();var on=BL.toggle(id,info);s.textContent=on?'★':'☆'};row.appendChild(s)})})}

/* courses overview: reading progress per semester (only once you have read something) */
if(/\/courses\/?$/.test(p)){D().then(function(d){var rd=BL.get().read||{},tot={},got={};Object.keys(d).forEach(function(k){var x=d[k];if(x.k!=='lecture'||!x.si)return;tot[x.si]=(tot[x.si]||0)+1;if(rd[k])got[x.si]=(got[x.si]||0)+1});Array.prototype.forEach.call(document.querySelectorAll('.sem-acc-block[data-sid]'),function(b){var sid=b.getAttribute('data-sid'),t=tot[sid]||0,g=got[sid]||0,el=b.querySelector('.fx-semprog');if(el&&t&&g){el.hidden=false;el.innerHTML=' · <b>'+g+'/'+t+'</b> read <span class="fx-pbar"><i style="width:'+Math.round(g/t*100)+'%"></i></span>'}})})}
/* files page: search and category filter */
(function(){var fb=document.querySelector('.fx-fbar');if(!fb)return;var cards=[].slice.call(document.querySelectorAll('.files-grid .file-card')),q=fb.querySelector('.fx-fq'),cnt=fb.querySelector('.fx-fcnt'),em=document.querySelector('.fx-fempty'),cur='All';
 function f(){var t=q.value.trim().toLowerCase(),n=0;cards.forEach(function(c){var ok=(cur==='All'||c.getAttribute('data-cat')===cur)&&(!t||c.textContent.toLowerCase().indexOf(t)>-1);c.style.display=ok?'':'none';if(ok)n++});cnt.textContent=n+' of '+cards.length+' shown';if(em)em.hidden=n>0}
 q.addEventListener('input',f);fb.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.fx-chip');if(!b)return;cur=b.getAttribute('data-c');[].forEach.call(fb.querySelectorAll('.fx-chip'),function(x){x.classList.toggle('on',x===b)});f()});f()})();
/* photo gallery: big preview (swipe, pinch / double-tap zoom, arrows, keyboard, phone Back button) */
(function(){var grid=document.querySelector('.gallery-grid-inner');if(!grid)return;
var items=[].slice.call(grid.querySelectorAll('.gallery-item')),list=items.map(function(it){var im=it.querySelector('img');return{src:it.getAttribute('data-src')||(im&&im.getAttribute('src'))||'',cap:it.getAttribute('data-cap')||''}});
var RM=false;try{RM=matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){}
var CSS=".glb{position:fixed;inset:0;z-index:99990;background:rgba(5,9,18,.95);backdrop-filter:blur(6px);display:flex;flex-direction:column;color:#fff;font-family:'DM Sans',system-ui,sans-serif;animation:glbIn .22s ease both;overscroll-behavior:contain}.glb.out{animation:glbOut .2s ease both}@keyframes glbIn{from{opacity:0}to{opacity:1}}@keyframes glbOut{to{opacity:0}}"+
".glb-top{position:absolute;top:0;left:0;right:0;z-index:3;display:flex;justify-content:space-between;align-items:center;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 28px;background:linear-gradient(180deg,rgba(0,0,0,.55),transparent)}.glb-cnt{font-size:.85rem;font-weight:700;letter-spacing:.04em;opacity:.9}.glb-act{display:flex;gap:8px}"+
".glb-ib{width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.1);color:#fff;font-size:1.05rem;display:flex;align-items:center;justify-content:center;cursor:pointer;text-decoration:none;transition:background .15s}.glb-ib:hover{background:rgba(255,255,255,.22)}"+
".glb-stage{position:relative;flex:1;display:flex;align-items:center;justify-content:center;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}.glb-img{max-width:100%;max-height:100%;object-fit:contain;transform-origin:50% 50%;will-change:transform,opacity;transition:opacity .2s ease;opacity:0;cursor:zoom-in;-webkit-user-drag:none}.glb-img.on{opacity:1}.glb-img.zoom{cursor:grab}.glb-img.drag{transition:none}"+
".glb-spin{position:absolute;width:34px;height:34px;border-radius:50%;border:3px solid rgba(255,255,255,.2);border-top-color:#8FE3DA;animation:glbSp .8s linear infinite}@keyframes glbSp{to{transform:rotate(360deg)}}.glb-spin.hide{display:none}"+
".glb-nav{position:absolute;top:50%;transform:translateY(-50%);z-index:3;width:48px;height:64px;border:0;border-radius:12px;background:rgba(255,255,255,.1);color:#fff;font-size:2rem;line-height:1;cursor:pointer;transition:background .15s}.glb-nav:hover{background:rgba(255,255,255,.24)}.glb-prev{left:12px}.glb-next{right:12px}.glb-nav[disabled]{opacity:.25;cursor:default}"+
".glb-cap{position:absolute;left:0;right:0;bottom:0;z-index:3;text-align:center;padding:34px 70px calc(16px + env(safe-area-inset-bottom,0px));background:linear-gradient(0deg,rgba(0,0,0,.7),transparent);font-size:1rem;font-weight:600;line-height:1.4;pointer-events:none}.glb-cap:empty{display:none}"+
"@media(max-width:700px){.glb-nav{width:40px;height:52px;font-size:1.6rem;background:rgba(0,0,0,.35)}.glb-prev{left:6px}.glb-next{right:6px}.glb-cap{padding:30px 54px calc(14px + env(safe-area-inset-bottom,0px));font-size:.9rem}}@media(prefers-reduced-motion:reduce){.glb,.glb-img{animation:none!important;transition:none!important}}";
var ov,st,im,cp,cn,ps,nx,og,sp,idx=0,sc=1,tx=0,ty=0,isOpen=false,opener=null,ptrs={},pinch=null,drag=null,lastTap=0,lastX=0,lastY=0,lastType='mouse',hist=false;
function style(){if(document.getElementById('glbCss'))return;var s=document.createElement('style');s.id='glbCss';s.textContent=CSS;document.head.appendChild(s)}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function bounds(){var w=im.clientWidth*sc,h=im.clientHeight*sc,sw=st.clientWidth,sh=st.clientHeight;return{x:Math.max(0,(w-sw)/2),y:Math.max(0,(h-sh)/2)}}
function apply(){var b=bounds();tx=clamp(tx,-b.x,b.x);ty=clamp(ty,-b.y,b.y);im.style.transform='translate('+tx+'px,'+ty+'px) scale('+sc+')';im.classList.toggle('zoom',sc>1.01)}
function reset(){sc=1;tx=0;ty=0;im.style.transform=''}
function zoomAt(ns,cx,cy){ns=clamp(ns,1,6);var r=st.getBoundingClientRect(),ox=cx-(r.left+r.width/2),oy=cy-(r.top+r.height/2);tx=ox-ns*(ox-tx)/sc;ty=oy-ns*(oy-ty)/sc;sc=ns;if(sc<=1.02){sc=1;tx=0;ty=0}apply()}
function show(i,dir){idx=(i+list.length)%list.length;var it=list[idx];reset();im.classList.remove('on');sp.classList.remove('hide');cn.textContent=(idx+1)+' / '+list.length;cp.textContent=it.cap;og.href=it.src;ps.disabled=list.length<2;nx.disabled=list.length<2;
 var n=new Image();n.onload=function(){if(list[idx]!==it)return;im.src=it.src;im.alt=it.cap;sp.classList.add('hide');requestAnimationFrame(function(){im.classList.add('on')})};n.onerror=function(){if(list[idx]!==it)return;sp.classList.add('hide');im.removeAttribute('src');cp.textContent=(it.cap?it.cap+' — ':'')+'photo could not be loaded'};n.src=it.src;
 [idx+1,idx-1].forEach(function(j){var p=list[(j+list.length)%list.length];if(p){var q=new Image();q.src=p.src}})}
function go(d){if(list.length<2)return;if(RM){show(idx+d);return}im.classList.add('drag');im.style.transition='opacity .12s';im.classList.remove('on');setTimeout(function(){im.classList.remove('drag');im.style.transition='';show(idx+d)},110)}
function build(){style();ov=document.createElement('div');ov.className='glb';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Photo viewer');
 ov.innerHTML='<div class="glb-top"><span class="glb-cnt"></span><div class="glb-act"><a class="glb-ib glb-orig" target="_blank" rel="noopener" title="Open the original photo" aria-label="Open the original photo">↗</a><button type="button" class="glb-ib glb-x" aria-label="Close">✕</button></div></div><button type="button" class="glb-nav glb-prev" aria-label="Previous photo">‹</button><div class="glb-stage"><div class="glb-spin"></div><img class="glb-img" alt="" draggable="false"></div><button type="button" class="glb-nav glb-next" aria-label="Next photo">›</button><div class="glb-cap"></div>';
 document.body.appendChild(ov);st=ov.querySelector('.glb-stage');im=ov.querySelector('.glb-img');cp=ov.querySelector('.glb-cap');cn=ov.querySelector('.glb-cnt');ps=ov.querySelector('.glb-prev');nx=ov.querySelector('.glb-next');og=ov.querySelector('.glb-orig');sp=ov.querySelector('.glb-spin');
 ov.querySelector('.glb-x').onclick=function(){close()};ps.onclick=function(){go(-1)};nx.onclick=function(){go(1)};
 st.addEventListener('wheel',function(e){e.preventDefault();zoomAt(sc*Math.exp(-e.deltaY*0.0018),e.clientX,e.clientY)},{passive:false});
 st.addEventListener('dblclick',function(e){if(lastType!=='mouse')return;var r=im.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return;if(sc>1)zoomAt(1,e.clientX,e.clientY);else zoomAt(2.6,e.clientX,e.clientY)});
 st.addEventListener('pointerdown',function(e){lastType=e.pointerType;if(e.pointerType==='mouse'&&e.button!==0)return;try{st.setPointerCapture(e.pointerId)}catch(x){}ptrs[e.pointerId]={x:e.clientX,y:e.clientY};var ids=Object.keys(ptrs);
  if(ids.length===2){var a=ptrs[ids[0]],b=ptrs[ids[1]];pinch={d:Math.hypot(a.x-b.x,a.y-b.y)||1,s:sc};drag=null}else if(ids.length===1){drag={x:e.clientX,y:e.clientY,t:Date.now(),dx:0,dy:0,tx:tx,ty:ty,moved:false,onImg:e.target===im};im.classList.add('drag')}});
 st.addEventListener('pointermove',function(e){if(!ptrs[e.pointerId])return;ptrs[e.pointerId]={x:e.clientX,y:e.clientY};var ids=Object.keys(ptrs);
  if(pinch&&ids.length>=2){var a=ptrs[ids[0]],b=ptrs[ids[1]],d=Math.hypot(a.x-b.x,a.y-b.y)||1;zoomAt(pinch.s*d/pinch.d,(a.x+b.x)/2,(a.y+b.y)/2);return}
  if(!drag)return;drag.dx=e.clientX-drag.x;drag.dy=e.clientY-drag.y;if(Math.abs(drag.dx)+Math.abs(drag.dy)>6)drag.moved=true;
  if(sc>1){tx=drag.tx+drag.dx;ty=drag.ty+drag.dy;apply()}else if(drag.moved){im.style.transform='translate('+drag.dx*0.6+'px,'+(drag.dy>0?drag.dy*0.5:0)+'px)';im.style.opacity=String(Math.max(.35,1-Math.abs(drag.dx)/500-Math.max(0,drag.dy)/500))}});
 function up(e){var had=ptrs[e.pointerId];delete ptrs[e.pointerId];if(pinch){if(Object.keys(ptrs).length<2){pinch=null;if(sc<1.05){reset()}drag=null;im.classList.remove('drag')}return}
  if(!drag||!had)return;var d=drag;drag=null;im.classList.remove('drag');im.style.opacity='';
  if(!d.moved){var now=Date.now();if(e.pointerType!=='mouse'&&d.onImg){if(now-lastTap<380&&Math.hypot(e.clientX-lastX,e.clientY-lastY)<40){lastTap=0;if(sc>1)zoomAt(1,e.clientX,e.clientY);else zoomAt(2.6,e.clientX,e.clientY)}else{lastTap=now;lastX=e.clientX;lastY=e.clientY}}else if(!d.onImg){close()}return}
  if(sc>1)return;
  if(d.dy>110&&Math.abs(d.dy)>Math.abs(d.dx)){close();return}
  if(Math.abs(d.dx)>55&&Math.abs(d.dx)>Math.abs(d.dy)*1.2){im.style.transform='';go(d.dx<0?1:-1);return}
  im.style.transform=''}
 st.addEventListener('pointerup',up);st.addEventListener('pointercancel',function(e){delete ptrs[e.pointerId];pinch=null;drag=null;im.classList.remove('drag');im.style.opacity='';if(sc<=1)im.style.transform=''});
 ov.addEventListener('click',function(e){if(e.target===ov)close()})}
function kd(e){if(!isOpen)return;if(e.key==='Escape'){e.preventDefault();close()}else if(e.key==='ArrowRight'){e.preventDefault();go(1)}else if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}else if(e.key==='+'||e.key==='='){var r=st.getBoundingClientRect();zoomAt(sc*1.4,r.left+r.width/2,r.top+r.height/2)}else if(e.key==='-'){var r2=st.getBoundingClientRect();zoomAt(sc/1.4,r2.left+r2.width/2,r2.top+r2.height/2)}else if(e.key==='0'){reset()}}
function pop(){if(isOpen){hist=false;close(true)}}
function openAt(i,from){if(i<0||!list.length)return;if(!ov)build();opener=from||null;isOpen=true;ptrs={};pinch=null;drag=null;ov.classList.remove('out');ov.style.display='';document.body.style.overflow='hidden';show(i);document.addEventListener('keydown',kd);
 try{history.pushState({bmeGlb:1},'');hist=true}catch(e){hist=false}try{ov.querySelector('.glb-x').focus({preventScroll:true})}catch(e){}}
function close(fromPop){if(!isOpen)return;isOpen=false;document.removeEventListener('keydown',kd);document.body.style.overflow='';if(hist&&!fromPop){hist=false;try{history.back()}catch(e){}}ov.classList.add('out');setTimeout(function(){if(!isOpen){ov.style.display='none';im.removeAttribute('src');im.classList.remove('on')}},210);if(opener&&opener.focus){try{opener.focus({preventScroll:true})}catch(e){}}}
window.addEventListener('popstate',pop);
grid.addEventListener('click',function(e){var it=e.target.closest&&e.target.closest('.gallery-item');if(it)openAt(items.indexOf(it),it)});
grid.addEventListener('keydown',function(e){if(e.key!=='Enter'&&e.key!==' ')return;var it=e.target.closest&&e.target.closest('.gallery-item');if(it){e.preventDefault();openAt(items.indexOf(it),it)}});
[].forEach.call(document.querySelectorAll('.slideshow-slide'),function(s){var sim=s.querySelector('img');if(!sim)return;sim.style.cursor='zoom-in';sim.addEventListener('click',function(){var src=sim.getAttribute('src'),i=-1;list.forEach(function(x,k){if(i<0&&x.src===src)i=k});openAt(i<0?0:i,sim)})});
window.openGallery=function(src,c){var i=-1;list.forEach(function(x,k){if(i<0&&x.src===src)i=k});openAt(i<0?0:i)};
})();

/* install button + service worker */
var ip=null,ib=function(){return document.getElementById('fxInstall')};
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();ip=e;if(ib())ib().hidden=false});
window.addEventListener('appinstalled',function(){if(ib())ib().hidden=true});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('#fxInstall');if(a){e.preventDefault();if(ip){ip.prompt();ip=null}}});
if(/iphone|ipad|ipod/i.test(navigator.userAgent)&&!navigator.standalone&&ib()){ib().hidden=false;ib().innerHTML='<span class="fx-ic">📲</span><span>Add to Home Screen</span>';ib().title='In Safari tap Share, then Add to Home Screen'}
if('serviceWorker' in navigator&&window.isSecureContext)navigator.serviceWorker.register(B+'sw.js?v='+(window.BME_V||''),{scope:B}).catch(function(){});
})();

/* BME6 birthday celebration — window.BMEBday.init(list,{today,force}) ; list = [[month,day,name],...] */
(function(){
if(window.BMEBday)return;
var RM=false;try{RM=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){}
var COL=['#FFC83D','#FF6B8B','#3FD0C9','#8B7CF6','#FF9F43','#4ADE80','#60A5FA','#F472B6'];
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function dhaka(){try{var o={};new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Dhaka',day:'2-digit',month:'2-digit',year:'numeric'}).formatToParts(new Date()).forEach(function(p){o[p.type]=p.value});return{m:+o.month,d:+o.day,k:o.year+'-'+o.month+'-'+o.day}}catch(e){var n=new Date();return{m:n.getMonth()+1,d:n.getDate(),k:n.toISOString().slice(0,10)}}}
function who(list,t){return(list||[]).filter(function(x){return+x[0]===t.m&&+x[1]===t.d&&x[2]}).map(function(x){return String(x[2])})}
function nice(names){return names.length<=2?names.join(' & '):names.slice(0,2).join(', ')+' & '+(names.length-2)+' more'}
var CSS=
".bdyo{position:fixed;inset:0;z-index:99997;display:flex;align-items:center;justify-content:center;overflow:hidden;background:radial-gradient(ellipse at 50% 35%,#3a1d5c 0%,#1a1038 45%,#0a0a22 100%);color:#fff;font-family:'DM Sans',system-ui,-apple-system,'Segoe UI',sans-serif;animation:bdyIn .5s ease both}"+
".bdyo.out{animation:bdyOut .6s ease both;pointer-events:none}@keyframes bdyIn{from{opacity:0}to{opacity:1}}@keyframes bdyOut{to{opacity:0;transform:scale(1.04)}}"+
".bdy-glow{position:absolute;width:140vmin;height:140vmin;left:50%;top:38%;transform:translate(-50%,-50%);background:conic-gradient(from 0deg,rgba(255,200,61,.16),rgba(255,107,139,.16),rgba(63,208,201,.14),rgba(139,124,246,.16),rgba(255,200,61,.16));border-radius:50%;filter:blur(40px);animation:bdySpin 14s linear infinite}@keyframes bdySpin{to{transform:translate(-50%,-50%) rotate(360deg)}}"+
".bdy-bl{position:absolute;bottom:-18vh;width:54px;height:68px;border-radius:50% 50% 48% 48%/58% 58% 42% 42%;background:radial-gradient(circle at 30% 28%,rgba(255,255,255,.65),transparent 38%),var(--c);box-shadow:inset -6px -8px 14px rgba(0,0,0,.18);animation:bdyUp var(--t) ease-in var(--d) infinite}"+
".bdy-bl::after{content:'';position:absolute;left:50%;top:100%;width:1px;height:70px;background:rgba(255,255,255,.4)}"+
"@keyframes bdyUp{0%{transform:translate(0,0) rotate(-4deg)}25%{transform:translate(18px,-30vh) rotate(5deg)}50%{transform:translate(-14px,-62vh) rotate(-5deg)}75%{transform:translate(16px,-95vh) rotate(4deg)}100%{transform:translate(0,-140vh) rotate(-3deg)}}"+
".bdy-c{position:relative;z-index:2;text-align:center;padding:24px 22px;max-width:640px}"+
".bdy-c::before{content:'';position:absolute;inset:-8% -12%;z-index:-1;background:radial-gradient(closest-side,rgba(14,8,34,.62),transparent)}"+
".bdy-cake{width:min(46vw,190px);height:auto;filter:drop-shadow(0 10px 24px rgba(0,0,0,.4));animation:bdyPop .9s cubic-bezier(.2,1.4,.4,1) .15s both}"+
".bdy-fl{transform-origin:50% 90%;animation:bdyFl .35s ease-in-out infinite alternate}.bdy-fl:nth-of-type(2){animation-delay:.12s}.bdy-fl:nth-of-type(3){animation-delay:.22s}@keyframes bdyFl{from{transform:scale(1,1) rotate(-3deg)}to{transform:scale(.88,1.14) rotate(3deg)}}"+
".bdy-hb{font:600 clamp(2rem,9vw,3.6rem)/1.05 'Source Serif 4',Georgia,serif;margin:10px 0 6px;background:linear-gradient(90deg,#FFC83D,#FF6B8B,#8B7CF6,#3FD0C9,#FFC83D);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:bdyShim 4s linear infinite,bdyPop .8s cubic-bezier(.2,1.4,.4,1) .45s both}@keyframes bdyShim{to{background-position:-300% 0}}"+
".bdy-nm{font:600 clamp(1.4rem,6.4vw,2.3rem)/1.2 'Source Serif 4',Georgia,serif;margin:4px 0;animation:bdyPop .7s cubic-bezier(.2,1.4,.4,1) both}.bdy-nm::before,.bdy-nm::after{content:'✨';margin:0 .35em;font-size:.7em}"+
".bdy-sub{margin:14px auto 22px;color:#d9cdf5;font-size:clamp(.9rem,3.6vw,1.08rem);max-width:480px}"+
".bdy-go{border:0;border-radius:999px;padding:13px 28px;font:700 1rem 'DM Sans',sans-serif;cursor:pointer;color:#2a0f3d;background:linear-gradient(135deg,#FFC83D,#FF8FA8);box-shadow:0 10px 30px rgba(255,140,170,.4);animation:bdyPop .7s cubic-bezier(.2,1.4,.4,1) 1s both}.bdy-go:focus-visible{outline:3px solid #fff;outline-offset:3px}"+
"@keyframes bdyPop{0%{opacity:0;transform:scale(.4) translateY(20px)}100%{opacity:1;transform:none}}"+
".bdy-cv{position:fixed;inset:0;width:100%;height:100%;z-index:99998;pointer-events:none}"+
".bdyp{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:9996;display:flex;align-items:center;gap:8px;max-width:min(94vw,520px);padding:8px 8px 8px 14px;border-radius:999px;background:linear-gradient(135deg,rgba(58,29,92,.94),rgba(112,40,92,.94));color:#fff;font:600 .88rem 'DM Sans',system-ui,sans-serif;box-shadow:0 10px 34px rgba(60,20,90,.45),0 0 0 1px rgba(255,200,61,.5);backdrop-filter:blur(8px);animation:bdyPill 2.6s ease-in-out infinite}"+
"@keyframes bdyPill{0%,100%{box-shadow:0 10px 34px rgba(60,20,90,.45),0 0 0 1px rgba(255,200,61,.45)}50%{box-shadow:0 10px 34px rgba(60,20,90,.45),0 0 0 6px rgba(255,200,61,.22)}}.bdyp button{border:0;cursor:pointer;font:inherit}.bdyp .t{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;background:none;color:#fff;text-align:left;padding:4px 0}.bdyp .x{width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.14);color:#fff}"+
".bdy-sec{margin:18px auto}.bdyh{position:relative;overflow:hidden;display:flex;gap:18px;align-items:center;flex-wrap:wrap;padding:20px 22px;border-radius:20px;color:#fff;background:linear-gradient(120deg,#3a1d5c,#7a2c6a 55%,#c2446b);box-shadow:0 14px 40px rgba(90,30,100,.35)}"+
".bdyh::before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 12% 20%,rgba(255,200,61,.25),transparent 40%),radial-gradient(circle at 90% 80%,rgba(63,208,201,.18),transparent 45%);pointer-events:none}"+
".bdyh svg{width:84px;height:auto;flex:none;position:relative}.bdyh .m{position:relative;flex:1;min-width:200px}.bdyh .k{font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:#FFD66B;font-weight:700}.bdyh .n{font:600 clamp(1.25rem,4.6vw,1.8rem)/1.2 'Source Serif 4',Georgia,serif;margin:3px 0}.bdyh .s{color:#EBDDFB;font-size:.9rem}"+
".bdyh button{position:relative;border:0;border-radius:999px;padding:11px 20px;font:700 .92rem 'DM Sans',sans-serif;cursor:pointer;color:#2a0f3d;background:linear-gradient(135deg,#FFC83D,#FF8FA8)}"+
"@media(prefers-reduced-motion:reduce){.bdyo,.bdy-glow,.bdy-bl,.bdy-fl,.bdy-hb,.bdy-nm,.bdy-go,.bdy-cake,.bdyp{animation:none!important}.bdy-bl{display:none}}";
function style(){if(document.getElementById('bdyCss'))return;var s=document.createElement('style');s.id='bdyCss';s.textContent=CSS;document.head.appendChild(s)}
function cake(cls){return'<svg class="'+(cls||'')+'" viewBox="0 0 120 124" aria-hidden="true"><ellipse cx="60" cy="112" rx="52" ry="8" fill="#000" opacity=".25"/><rect x="14" y="74" width="92" height="34" rx="9" fill="#FF8FA8"/><path d="M14 84c8 7 12-4 20 3s12-5 20 2 12-5 20 3 12-4 20 3 8-2 12 0V74H14z" fill="#FFF3E0"/><rect x="26" y="50" width="68" height="28" rx="8" fill="#8B7CF6"/><path d="M26 59c6 6 9-3 15 2s9-4 15 2 9-4 15 2 9-3 15 2 6-2 8 0V50H26z" fill="#FFF3E0"/><rect x="34" y="30" width="3.4" height="22" rx="1.7" fill="#3FD0C9"/><rect x="58" y="26" width="3.4" height="26" rx="1.7" fill="#FFC83D"/><rect x="83" y="30" width="3.4" height="22" rx="1.7" fill="#FF6B8B"/><path class="bdy-fl" d="M35.7 14c4 5 4 9 0 13-4-4-4-8 0-13z" fill="#FFB020"/><path class="bdy-fl" d="M59.7 10c4 5 4 9 0 13-4-4-4-8 0-13z" fill="#FFB020"/><path class="bdy-fl" d="M84.7 14c4 5 4 9 0 13-4-4-4-8 0-13z" fill="#FFB020"/></svg>'}
function confetti(ms,power){if(RM)return;var c=document.createElement('canvas');c.className='bdy-cv';document.body.appendChild(c);var x=c.getContext('2d'),dpr=Math.min(window.devicePixelRatio||1,2),W=c.width=innerWidth*dpr,H=c.height=innerHeight*dpr,n=Math.round(Math.min(190,innerWidth/5)*(power||1)),P=[],i,t0=performance.now(),end=false;
 function mk(top){return{x:Math.random()*W,y:top?-Math.random()*H*.5-20:Math.random()*-H*.2,vx:(Math.random()-.5)*3*dpr,vy:(2+Math.random()*4.5)*dpr,s:(6+Math.random()*8)*dpr,r:Math.random()*6.28,vr:(Math.random()-.5)*.3,c:COL[Math.floor(Math.random()*COL.length)],sh:Math.floor(Math.random()*3),w:Math.random()*6.28}}
 for(i=0;i<n;i++)P.push(mk(true));
 (function f(now){var el=now-t0;x.clearRect(0,0,W,H);var alive=0;for(var k=0;k<P.length;k++){var p=P[k];p.w+=.05;p.x+=p.vx+Math.sin(p.w)*.8*dpr;p.y+=p.vy;p.vy+=.012*dpr;p.r+=p.vr;if(p.y>H+30){if(el<ms){P[k]=mk(true);p=P[k]}else continue}alive++;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;if(p.sh===0)x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);else if(p.sh===1){x.beginPath();x.arc(0,0,p.s/3,0,6.283);x.fill()}else{x.beginPath();x.moveTo(0,-p.s/2);x.lineTo(p.s/2,p.s/2);x.lineTo(-p.s/2,p.s/2);x.closePath();x.fill()}x.restore()}
  if(alive&&!end)requestAnimationFrame(f);else c.remove()})(t0);
 return function(){end=true}}
function overlay(names){if(document.querySelector('.bdyo'))return;var o=document.createElement('div');o.className='bdyo';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Happy Birthday');
 var bl='';for(var i=0;i<11;i++)bl+='<i class="bdy-bl" style="left:'+(4+i*9)+'%;--c:'+COL[i%COL.length]+';--t:'+(8+i%4*1.6).toFixed(1)+'s;--d:-'+(i*0.9).toFixed(1)+'s"></i>';
 o.innerHTML='<div class="bdy-glow"></div>'+(RM?'':bl)+'<div class="bdy-c">'+cake('bdy-cake')+'<div class="bdy-hb">Happy Birthday!</div>'+names.slice(0,4).map(function(n,k){return'<div class="bdy-nm" style="animation-delay:'+(.8+k*.18)+'s">'+esc(n)+'</div>'}).join('')+(names.length>4?'<div class="bdy-sub" style="margin:4px 0">and '+(names.length-4)+' more</div>':'')+'<div class="bdy-sub">Wishing you a day full of joy, laughter and everything you love — from all of us at BME 6th Batch, Islamic University 💛</div><button class="bdy-go" type="button">Continue to website →</button></div>';
 document.body.appendChild(o);var stop=confetti(9000,1.1),done=false,tm;function close(){if(done)return;done=true;clearTimeout(tm);document.removeEventListener('keydown',kd);stop&&stop();o.classList.add('out');setTimeout(function(){o.remove()},650)}
 function kd(e){if(e.key==='Escape')close()}document.addEventListener('keydown',kd);o.querySelector('.bdy-go').onclick=close;tm=setTimeout(close,16000);try{o.querySelector('.bdy-go').focus({preventScroll:true})}catch(e){}return close}
function pill(names,t){var gone=false;try{gone=sessionStorage.getItem('bdy_px')===t.k}catch(e){}if(gone||document.querySelector('.bdyp'))return;var p=document.createElement('div');p.className='bdyp';p.innerHTML='<span aria-hidden="true">🎂</span><button class="t" type="button">Happy Birthday, '+esc(nice(names))+'! 🎉</button><button class="x" type="button" aria-label="Hide">✕</button>';document.body.appendChild(p);
 p.querySelector('.t').onclick=function(){confetti(3500,.8)};p.querySelector('.x').onclick=function(){p.remove();try{sessionStorage.setItem('bdy_px',t.k)}catch(e){}}}
function home(names){var host=document.querySelector('#page-home .section');if(!host||document.querySelector('.bdy-sec'))return;var s=document.createElement('div');s.className='section bdy-sec';s.innerHTML='<div class="bdyh">'+cake('')+'<div class="m"><div class="k">🎉 Today’s birthday</div><div class="n">'+esc(nice(names))+'</div><div class="s">Wishing you a wonderful year ahead, from all of BME 6th Batch 💛</div></div><button type="button">Celebrate 🎈</button></div>';host.parentNode.insertBefore(s,host);s.querySelector('button').onclick=function(){confetti(3500,.9)}}
function init(list,opt){opt=opt||{};var t=opt.today||dhaka(),names=who(list,t);if(!names.length)return false;style();var seen=false;try{seen=localStorage.getItem('bdy_seen')===t.k}catch(e){}
 if(opt.force||!seen){try{if(!opt.force)localStorage.setItem('bdy_seen',t.k)}catch(e){}overlay(names)}else confetti(2600,.7);pill(names,t);home(names);return true}
function preview(names){style();overlay(names&&names.length?names:['Your Name'])}
window.BMEBday={init:init,preview:preview,today:dhaka,who:who};
})();

;(function(){function go(){try{BMEBday.init(window.BME_BDAY)}catch(e){}}if(document.readyState=="loading")document.addEventListener("DOMContentLoaded",go);else go()})();
/* Facebook / Instagram / Messenger built-in browser: suggest Chrome (Android) or Safari (iPhone) */
(function(){
var ua=navigator.userAgent||'';
if(!/FBAN|FBAV|FB_IAB|FBIOS|FBSS|Instagram|Messenger/i.test(ua))return;
var KEY='bme_iab';try{if(sessionStorage.getItem(KEY)==='1')return}catch(e){}
var ios=/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),and=/Android/i.test(ua),br=ios?'Safari':'Chrome',shown=false;
function target(){var u=location.href;if(ios)return'x-safari-'+u;if(and){var l=document.createElement('a');l.href=u;return'intent://'+l.host+l.pathname+l.search+l.hash+'#Intent;scheme='+l.protocol.replace(':','')+';package=com.android.chrome;S.browser_fallback_url='+encodeURIComponent(u)+';end'}return u}
var CSS=".iab{position:fixed;inset:0;z-index:99996;display:flex;align-items:flex-end;justify-content:center;background:rgba(5,9,18,.62);backdrop-filter:blur(3px);font-family:'DM Sans',system-ui,-apple-system,'Segoe UI',sans-serif;animation:iabF .2s ease both}@keyframes iabF{from{opacity:0}to{opacity:1}}@keyframes iabU{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}"+
".iab-c{width:100%;max-width:440px;background:#fff;color:#1B2A3F;border-radius:22px 22px 0 0;padding:22px 20px calc(20px + env(safe-area-inset-bottom,0px));box-shadow:0 -12px 40px rgba(0,0,0,.35);animation:iabU .3s cubic-bezier(.2,.9,.3,1) both}@media(min-width:560px){.iab{align-items:center}.iab-c{border-radius:22px}}"+
".iab-c h3{margin:0 0 6px;font:600 1.18rem/1.25 'Source Serif 4',Georgia,serif;color:#0A1F3C}.iab-c p{margin:0 0 14px;color:#5B6B80;font-size:.9rem;line-height:1.5}.iab-ic{font-size:2rem;margin-bottom:4px}"+
".iab-b{display:flex;flex-direction:column;gap:10px}.iab-b button{display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:12px 18px;border-radius:14px;font:700 .95rem 'DM Sans',sans-serif;cursor:pointer;border:1px solid #D8D2C6;background:#fff;color:#0A1F3C;width:100%}.iab-b button.p{background:linear-gradient(135deg,#0E7C86,#B3202F);border-color:transparent;color:#fff}.iab-b button:active{transform:scale(.98)}"+
".iab-x{display:block;margin:12px auto 0;background:none;border:0;color:#5B6B80;font:600 .84rem 'DM Sans',sans-serif;text-decoration:underline;cursor:pointer}.iab-h{margin-top:12px;padding:10px 12px;border-radius:12px;background:#FFF6E0;color:#6B4E00;font-size:.82rem;line-height:1.45}";
var ov,hint;
function copy(btn){var u=location.href,ok=function(){btn.textContent='✓ Link copied';setTimeout(function(){btn.textContent='📋 Copy link'},2200)};
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(u).then(ok,function(){fb()})}else fb();
 function fb(){var t=document.createElement('textarea');t.value=u;t.style.cssText='position:fixed;opacity:0;top:0';document.body.appendChild(t);t.select();try{document.execCommand('copy');ok()}catch(e){btn.textContent='Press and hold the address bar to copy'}t.remove()}}
function open(){try{sessionStorage.setItem(KEY,'1')}catch(e){}hint.hidden=true;var t=target();location.href=t;setTimeout(function(){if(document.visibilityState==='visible'){hint.hidden=false}},1700)}
function close(){try{sessionStorage.setItem(KEY,'1')}catch(e){}if(ov)ov.remove()}
function show(){if(shown)return;shown=true;var s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);ov=document.createElement('div');ov.className='iab';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Open in '+br);
 ov.innerHTML='<div class="iab-c"><div class="iab-ic">🌐</div><h3>Open in '+br+' for a better experience</h3><p>You are viewing this site inside Facebook’s built-in browser. For the best experience — the PDF reader, downloads and your saved progress — please open it in '+br+'.</p><div class="iab-b"><button type="button" class="p iab-o">'+(ios?'🧭':'🌍')+' Open in '+br+'</button><button type="button" class="iab-cp">📋 Copy link</button></div><div class="iab-h" hidden>Nothing happened? '+(ios?'Tap the <b>⋯</b> button at the bottom-right and choose <b>Open in Safari</b>.':'Tap the <b>⋮</b> button at the top-right and choose <b>Open in Chrome</b> (or <b>Open in browser</b>).')+' Or copy the link and paste it in '+br+'.</div><button type="button" class="iab-x">Continue here</button></div>';
 document.body.appendChild(ov);hint=ov.querySelector('.iab-h');ov.querySelector('.iab-o').onclick=open;var cb=ov.querySelector('.iab-cp');cb.onclick=function(){copy(cb)};ov.querySelector('.iab-x').onclick=close;ov.addEventListener('click',function(e){if(e.target===ov)close()})}
window.BMEInApp={target:target,show:show,browser:br};
function go(){setTimeout(show,500)}
if(document.readyState==='complete')go();else window.addEventListener('load',go);
})();
