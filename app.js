// Data-driven portfolio + animations + filters + lightbox
const GALLERY_DATA = [
  // thumbs from Unsplash (free) and videos as YouTube embeds or sample mp4
  {title:'30s Product Ad',cat:'ads',thumb:'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop',embed:'https://www.youtube.com/embed/dQw4w9WgXcQ'},
  {title:'Reel — Fitness Brand',cat:'shorts',thumb:'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop',embed:'https://www.youtube.com/embed/aqz-KE-bpKQ'},
  {title:'Gaming Montage',cat:'gaming',thumb:'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop',embed:'https://www.youtube.com/embed/2Vv-BfVoq4g'},
  {title:'Football Hype Edit',cat:'football',thumb:'https://images.unsplash.com/photo-1521417531039-6949f3f9f2b5?q=80&w=1200&auto=format&fit=crop',embed:'https://www.youtube.com/embed/q6EoRBvdVPQ'},
  {title:'Color Grade — Mood Film',cat:'color',thumb:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop',embed:'https://www.youtube.com/embed/aqz-KE-bpKQ'},
  {title:'Anime Motion Edit',cat:'anime',thumb:'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?q=80&w=1200&auto=format&fit=crop',embed:'https://www.youtube.com/embed/ScMzIvxBSi4'},
  {title:'eCom—UGC Ad',cat:'ecom',thumb:'https://images.unsplash.com/photo-1519336555923-59661f41bb68?q=80&w=1200&auto=format&fit=crop',embed:'https://www.youtube.com/embed/aqz-KE-bpKQ'},
  {title:'Travel Vlog',cat:'longform',thumb:'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1200&auto=format&fit=crop',embed:'https://www.youtube.com/embed/kXYiU_JCYtU'},
  {title:'Mini Doc — Founder Story',cat:'docu',thumb:'https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1200&auto=format&fit=crop',embed:'https://www.youtube.com/embed/kJQP7kiw5Fk'},
];

const gallery = document.getElementById('gallery');

function renderCards(items){
  gallery.innerHTML = items.map(item => `
    <article class="card" data-cat="${item.cat}">
      <img class="card__thumb" src="${item.thumb}" alt="${item.title}">
      <div class="play"><button data-embed="${item.embed}" aria-label="Play ${item.title}">▶ Play</button></div>
      <div class="card__meta"><span>${labelFromCat(item.cat)}</span><span>16:9</span></div>
      <h3 class="card__title">${item.title}</h3>
    </article>
  `).join('');
}
renderCards(GALLERY_DATA);

// Filter logic
const chips = document.querySelectorAll('.chip');
chips.forEach(chip => chip.addEventListener('click', () => {
  chips.forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  const f = chip.dataset.filter;
  if(f === 'all'){ renderCards(GALLERY_DATA); attachCardEvents(); revealRefresh(); return; }
  const filtered = GALLERY_DATA.filter(v => v.cat === f);
  renderCards(filtered); attachCardEvents(); revealRefresh();
}));

function labelFromCat(cat){
  return ({
    shorts:'Short-form', longform:'Long-form', gaming:'Gaming',
    football:'Football', ecom:'eCommerce Ads', docu:'Documentary',
    color:'Color Grading', anime:'Anime', ads:'Ads'
  })[cat] || cat;
}

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxContent = document.getElementById('lightboxContent');
const lightboxClose = document.getElementById('lightboxClose');

function attachCardEvents(){
  document.querySelectorAll('.play button').forEach(btn => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-embed');
      lightboxContent.innerHTML = `<iframe width="100%" height="100%" src="${src}?autoplay=1" title="Video" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
      lightbox.classList.remove('hidden');
    });
  });
}
attachCardEvents();
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e)=>{ if(e.target.classList.contains('lightbox__backdrop')) closeLightbox(); });
function closeLightbox(){ lightbox.classList.add('hidden'); lightboxContent.innerHTML=''; }

// Reveal on scroll (IntersectionObserver)
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
function revealRefresh(){ document.querySelectorAll('.reveal:not(.visible)').forEach(el=>observer.observe(el)); }

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
