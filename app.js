const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const date=d=>`${d>31?d-31:d} ${d>31?'ianuarie':'decembrie'}`;
const post=d=>POSTS.find(p=>p.day===d);
const source=d=>SESSIONS.find(s=>s.items.includes(d));
const nav=()=>'<nav class="page-nav" aria-label="Navigare"><a class="chip" href="#acasa">Acasă</a><a class="chip" href="#branding">Branding kit</a><a class="chip" href="#postari">Postări</a><a class="chip" href="#filmari">Filmări</a></nav>';
const video=p=>!['Carusel','Foto','Afiș'].includes(p.kind);
function detail(p,production=false){
 const s=source(p.day);
 return `<article class="card material-card day-detail" id="post-detail" tabindex="-1"><p class="eyebrow">${date(p.day)} · ${esc(p.kind)}</p><h3>${esc(p.title)}</h3>${p.pending?'<p class="pending">Direcție propusă · de confirmat</p>':''}<h4>Ideea principală</h4><p>${esc(p.idea)}</p>${video(p)?`<h4>${p.kind==='Trend'?'Trend':'Script'}</h4><div class="script-lines"><p>${esc(p.script||'vom updata')}</p></div>`:'<h4>Text pentru postare</h4><p>vom updata</p>'}<h4>${p.kind==='Afiș'?'Direcție grafică':video(p)?'Cadre de filmat':'Direcție foto'}</h4><p>${esc(p.shots)}</p>${p.edit?`<h4>Montaj și sunet</h4><p>${esc(p.edit)}</p>`:''}${production?'':`<div class="chipset"><a class="chip" href="#material-${s.day}-${p.day}">Detalii de producție · ${date(s.day)}</a></div>`}</article>`;
}
function calendar(day=null,filter='all'){
 const headers=['Luni','Marți','Miercuri','Joi','Vineri','Sâmbătă','Duminică'].map(d=>`<div class="grid-weekday">${d}</div>`).join('');
 const firstDay = new Date(Date.UTC(2026, 11, 1));
 const leadingCells = (firstDay.getUTCDay() + 6) % 7;
 const cells = Array.from({length: leadingCells + 34}, (_, i) => {
 const d = i - leadingCells + 1; if (d < 3)return '<div class="online-day blank" aria-hidden="true"></div>';
 const p=post(d),dim=filter!=='all'&&p&&(filter==='video'?!video(p):video(p));
 return `<a class="online-day ${d===day?'is-selected':''}" href="#postare-${d}" ${dim?'style="opacity:.35"':''} aria-label="${date(d)} · ${esc(p?p.kind+' · '+p.title:'Fără postare')}"><strong>${d>31?d-31:d}${d===32?'<small> ian.</small>':''}</strong><span class="online-format">${p?esc(p.kind):'Liber'}</span>${p?`<span class="online-title">${esc(p.title)}</span>`:''}</a>`;
 }).join('');
 return nav()+`<h1 class="page-heading">Calendar postări</h1><div class="calendar-toolbar"><p>3 decembrie 2026 – 3 ianuarie 2027</p><label>Arată <select id="filter" aria-label="Filtrează postările"><option value="all">Toate materialele</option><option value="video">Clipuri</option><option value="photo">Foto și afișe</option></select></label></div><div class="online-scroll" tabindex="0" role="region" aria-label="Calendar decembrie și început de ianuarie"><div class="online-grid">${headers}${cells}</div></div>${day?(post(day)?detail(post(day)):`<article class="day-detail" id="post-detail" tabindex="-1"><h3>${date(day)}</h3><p>Fără postare programată.</p></article>`):''}`;
}
function filming(day){
 const s=SESSIONS.find(s=>s.day===day)||SESSIONS[0];
 return nav()+`<h1 class="page-heading">Calendar de filmări</h1><p class="notice">Filmăm cu un singur prezentator. În bucătărie, aceeași persoană prezintă, iar mâinile echipei apar în cadrele de preparare.</p><nav class="session-list" aria-label="Sesiuni de filmare">${SESSIONS.map(x=>`<a href="#filmare-${x.day}" ${x.day===s.day?'aria-current="true"':''}><strong class="date">${date(x.day)}</strong><p class="session-meta">${esc(x.title)}</p></a>`).join('')}</nav><div class="detail"><div class="heading"><p class="eyebrow">Sesiune de filmare</p><h2>${date(s.day)}</h2><p>${esc(s.note)}</p></div><div class="cards">${s.items.map(d=>{const p=post(d);return `<a class="card material-link" href="#material-${s.day}-${d}"><h3>${esc(p.title)}</h3><p>${p.kind==='Trend'?'vom updata':esc(p.shots)}</p><p class="label">Publicăm pe</p><span class="chip">${date(d)} · ${esc(p.kind)}</span>${p.kind==='Afiș'?'<p class="pending">Grafică · fără comandă de preparate</p>':''}</a>`}).join('')}</div></div>`;
}
function branding(){
 const colors=[['Galben auriu','#E8B84B','Accente, cuvinte evidențiate și detalii.'],['Verde','#4A7C6F','Suprafețe de accent și carusele.'],['Verde închis','#3A6358','Fundal principal pentru grafici.'],['Crem','#F5F0E8','Text deschis și fundaluri luminoase.'],['Cărbune','#1A1A1A','Text pe crem și contrast.']];
 return nav()+`<h1 class="page-heading">Branding kit</h1><div class="brand-contents"><article class="card brand-logo"><h2>Logo</h2><img src="assets/logo.webp" alt="Logo original Iberico"><p>Logo preluat de pe site-ul Iberico. Păstrăm proporțiile și spațiul liber în jur. Culorile paletei sunt cele verificate în stilurile site-ului.</p></article><article class="card"><h2>Paletă de culori</h2><p>Verde închis și crem dominante, galben pentru accente.</p><div class="palette">${colors.map(([n,c,u])=>`<div><i style="background:${c}"></i><strong>${n}</strong><br><button class="swatch-copy" data-copy="${c}" aria-label="Copiază ${c}">${c}</button><p>${u}</p></div>`).join('')}</div><p id="copy-status" role="status" aria-live="polite"></p></article><article class="card"><h2>Fonturi</h2><div class="brand-type"><div><p class="serif-sample">Playfair Display</p><p>Titluri Medium sau Semibold. Italic pentru o expresie scurtă.</p></div><div><p class="sans-sample">Lato</p><p>Bold pentru subtitrări. Regular și Bold pentru informații și date.</p></div></div><div class="brand-sample"><h3>Decembrie <em>la Iberico</em></h3><p>Mâncare românească, la masă în Centrul Vechi.</p></div></article><article class="card"><h2>Coperți și subtitrări</h2><p>Coperți cu un cadru din clip și titlu de 3–6 cuvinte în Playfair Display. Text crem și un accent galben. Păstrăm aceeași poziționare între episoade.</p><p class="brand-rule">Subtitrări Lato Bold, maximum două rânduri. Umbră discretă sau gradient pentru contrast. Poziționare adaptată feței și farfuriei, în interiorul zonei sigure a platformei.</p></article><article class="card"><h2>Foto, carusele și afișe</h2><p>Lumină caldă, piele naturală, farfurii albe și textură vizibilă în mâncare. Fotografiem porția intactă înainte de cadrele în care se gustă.</p><p class="brand-rule">Carusele cu fotografie și titlu pe prima pagină. Afișe de sărbători pe verde închis, mesaj crem și accente galbene. Logo original și spațiu în jurul textului.</p></article><article class="card"><h2>În bucătăria Iberico</h2><p>Un episod la două săptămâni, cu același prezentator. De la al doilea episod, deschidem cu „Azi intrăm din nou în bucătăria Iberico”. Pe copertă, seria apare mic, iar preparatul mare.</p></article><article class="card"><h2>Referințe</h2><p><a href="https://restaurantiberico.ro/" target="_blank" rel="noopener">Site Iberico</a> · <a href="https://www.instagram.com/iberico_bar_de_tapas/" target="_blank" rel="noopener">Instagram Iberico</a></p></article></div>`;
}
let activeFilter='all';
let calendarScrollLeft = 0;
function show(){
 const route=location.hash||'#acasa',v=document.getElementById('view'),home=document.getElementById('home');
 home.hidden=route!=='#acasa';v.hidden=!home.hidden;if(!home.hidden){window.scrollTo(0,0);return}
 const previousCalendar = v.querySelector('.online-scroll');
 if (previousCalendar) calendarScrollLeft = previousCalendar.scrollLeft;
 const p=route.match(/^#postare-(\d+)$/),s=route.match(/^#filmare-(\d+)$/),m=route.match(/^#material-(\d+)-(\d+)$/);
 if(route==='#branding')v.innerHTML=branding();
 else if(route==='#postari'||p){v.innerHTML=calendar(p?+p[1]:null,activeFilter);const select=document.getElementById('filter');select.value=activeFilter;v.querySelector('.online-scroll').scrollLeft=calendarScrollLeft;select.onchange=()=>{activeFilter=select.value;show()};}
 else if(m&&post(+m[2]))v.innerHTML=nav()+`<a class="chip" href="#filmare-${m[1]}">Înapoi la sesiunea din ${date(+m[1])}</a>`+detail(post(+m[2]),true);
 else v.innerHTML=filming(s?+s[1]:SESSIONS[0].day);
 if(p)document.getElementById('post-detail')?.focus();else window.scrollTo(0,0);
}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;try{await navigator.clipboard.writeText(b.dataset.copy);document.getElementById('copy-status').textContent='Copiat '+b.dataset.copy;}catch{document.getElementById('copy-status').textContent='Codul culorii '+b.dataset.copy;}});
window.addEventListener('hashchange',show);show();
