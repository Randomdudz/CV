const experiences = [
  {year:'2025–26',title:'Chargé de projets — 70 ans de l’AFCAE',company:'Association française des cinémas d’art et d’essai',period:'Janvier 2025 → Janvier 2026',type:'CDD · Junior',missions:['Gestion de l’opération « Coups de Cœur surprises ».','Gestion des différentes actions liées aux 70 ans de l’association.','Création de contenus pour les 70 ans.','Co-organisation d’événements liés aux 70 ans : Festival de Cannes et colloque.'],tags:['Événementiel','Cinéma','Création de contenus']},
  {year:'2022–23',title:'Chargé de communication',company:'Fondation Engagement Médias pour les Jeunes',period:'Septembre 2022 → Septembre 2023',type:'Alternance',missions:['Stratégie et animation des réseaux sociaux : Instagram et Facebook.','Gestion et optimisation du site internet.','Coordination du rapport d’activité et appui à l’organisation des événements de la Fondation.','Organisation d’événements fédérateurs pour renforcer les liens associatifs.'],tags:['Communication','Réseaux sociaux','Événementiel']},
  {year:'2022',title:'Assistant pôle création et digital',company:'MullenLowe',period:'Mars → Septembre 2022',type:'Stage',missions:['Création de concepts publicitaires.','Élaboration de contenus digitaux.','Recherches iconographiques et audiovisuelles ciblées.','Conception de contenus éditoriaux.'],tags:['Création','Digital','Éditorial']},
  {year:'2021',title:'Chargé de production',company:'Télésud',period:'Mai → Juillet 2021',type:'Stage',missions:['Rédaction de contenus éditoriaux.','Montage et postproduction des reportages.','Aide à la préparation des dossiers pour les journalistes.'],tags:['Production','Montage','Rédaction']},
  {year:'2018–19',title:'Rédacteur — correspondance ministérielle',company:'Ministère de la Cohésion des Territoires',period:'Septembre 2018 → Septembre 2019',type:'',missions:['Rédaction de courriers.','Coordination des parapheurs entre le bureau des cabinets et le cabinet du ministre.','Gestion et amélioration des délais de réponse.'],tags:['Rédaction','Coordination']},
  {year:'2016–20',title:'Préparateur / vendeur',company:'Manufacture du chocolat Alain Ducasse · Paris',period:'Décembre 2016, 2017, 2018, 2019 et 2020',type:'Fêtes de fin d’année',missions:['Préparation des différents produits.','Vente dynamique en boutique.'],tags:['Relation client','Vente']}
];
const titles={accueil:'Accueil',experiences:'Expériences',formation:'Formation',competences:'Compétences',cinema:'Filmographie',contact:'Contact'};
const order=Object.keys(titles);
const container=document.querySelector('#page-container');
const icon=name=>`<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
const tags=items=>`<div class="tags">${items.map(x=>`<span class="tag">${x}</span>`).join('')}</div>`;
const head=title=>`<header class="page-head"><h2 id="section-title" tabindex="-1">${title}</h2></header>`;
function render(page){
  if(page==='accueil')return document.querySelector('#page-accueil').innerHTML;
  let content='';
  if(page==='experiences')content=head('Expériences')+experiences.map((x,i)=>`<article class="experience"><h3 style="margin:0"><button class="experience-toggle" aria-expanded="false" aria-controls="exp-${i}" id="toggle-${i}"><span class="exp-year">${x.year.replace(/–(\d\d)$/,(m,y)=>'–20'+y)}</span><span><span class="exp-title">${x.title}</span><span class="exp-company">${x.company}</span></span><span class="exp-plus" aria-hidden="true">+</span></button></h3><div class="experience-body" id="exp-${i}" role="region" aria-labelledby="toggle-${i}" aria-hidden="true" inert><div><div class="experience-content"><div class="exp-meta">${x.period}${x.type?' · '+x.type:''}</div><ul>${x.missions.map(m=>`<li>${m}</li>`).join('')}</ul></div></div></div></article>`).join('');
  if(page==='formation')content=head('Formation')+`<article class="education-item"><span class="education-year">2024</span><div><h3>Master en communication /<br>marketing événementiel</h3><p>XP School · Paris</p></div></article><article class="education-item"><span class="education-year">2015</span><div><h3>Baccalauréat littéraire</h3><p>Lycée Paul Robert · Les Lilas<br>Mention assez bien</p></div></article><div class="inline-note">${icon('pin')}<span>Permis de conduire B</span></div>`;
  if(page==='competences')content=head('Compétences')+`<section class="skill-section"><div class="skill-chips">${['Word','Canvas','PowerPoint','Photoshop'].map(x=>`<span class="skill-chip">${x}</span>`).join('')}</div></section><section class="skill-section"><h3>Langues</h3><div class="language-list"><div><strong>Français</strong><span>Langue native</span></div><div><strong>Anglais</strong><span>Courant</span></div><div><strong>Espagnol</strong><span>Courant</span></div></div></section><section class="interest-list"><h3>Intérêts</h3>${tags(['Voyage','Littérature','Cinéma','Animaux','E-sport'])}</section>`;
  if(page==='cinema')content=head('Filmographie')+`<div class="film-strip"><article class="film"><span class="film-year">2014</span><div><h3>Papa Oom Mow Mow</h3><p>De Sébastien de Fonseca<br>Second rôle</p></div></article><article class="film"><span class="film-year">2010</span><div><h3>Pièce montée</h3><p>De Denys Granier-Deferre<br>Enfant de chœur</p></div></article><article class="film"><span class="film-year">2006</span><div><h3>Comme t’y es belle !</h3><p>De Lisa Azuelos<br>Rôle d’Ilan</p></div></article></div>`;
  if(page==='contact')content=head('Contact')+`<div class="contact-links"><a class="contact-link" href="mailto:marlochappat@gmail.com">${icon('mail')}<span><small>E-MAIL</small><strong>marlochappat@gmail.com</strong></span><span aria-hidden="true">↗</span></a><a class="contact-link" href="tel:+33787349721">${icon('phone')}<span><small>TÉLÉPHONE</small><strong>07 87 34 97 21</strong></span><span aria-hidden="true">↗</span></a><div class="contact-link">${icon('pin')}<span><small>LOCALISATION</small><strong>Les Lilas, 93260 · France</strong></span></div></div><div class="contact-download"><a class="primary-button" href="assets/Marlon-Chappat-CV.pdf" download>CV en PDF ${icon('down')}</a></div>`;
  return `<section class="inner-page" aria-labelledby="section-title">${content}</section>`;
}
let currentPage=null;
let transitionId=0;
async function navigate(){
  const requested=location.hash.slice(1)||'accueil';
  const page=order.includes(requested)?requested:'accueil';
  if(page===currentPage)return;
  const id=++transitionId;
  if(currentPage!==null){container.classList.add('leaving');await new Promise(resolve=>setTimeout(resolve,150));if(id!==transitionId)return;}
  const isInitial=currentPage===null;
  currentPage=page;
  container.innerHTML=render(page);
  container.classList.remove('leaving');
  container.firstElementChild.classList.add('page-enter');
  document.querySelectorAll('[data-page]').forEach(a=>{if(a.dataset.page===page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  document.querySelector('#window-name').textContent=`marlon — ${titles[page].toLowerCase()}`;
  document.querySelector('#page-count').textContent=`0${order.indexOf(page)+1} / 06`;
  document.title=`${titles[page]} — Marlon Chappat`;
  if(!isInitial){container.focus({preventScroll:true});if(window.scrollY>150)document.querySelector('.window').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});}
}
container.addEventListener('click',e=>{
  const toggle=e.target.closest('.experience-toggle');if(!toggle)return;
  const open=toggle.getAttribute('aria-expanded')!=='true';
  toggle.setAttribute('aria-expanded',String(open));
  const panel=document.getElementById(toggle.getAttribute('aria-controls'));
  panel.inert=!open;panel.setAttribute('aria-hidden',String(!open));panel.classList.toggle('open',open);
});
window.addEventListener('hashchange',navigate);
document.querySelector('#year').textContent=new Date().getFullYear();
navigate();
