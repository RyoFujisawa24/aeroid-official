'use strict';
document.documentElement.classList.add('js');
const chars=window.AEROIDS;
const catalog=window.AEROID_TRACKS;
function artistMusic(id){document.dispatchEvent(new CustomEvent('aeroid:music',{detail:{artist:id}}));document.querySelector('#music').scrollIntoView({behavior:'smooth'});}
const roster=document.querySelector('#roster');
const stage=document.querySelector('#character-stage');
const dialog=document.querySelector('#dossier');
let selected=0,opener=null;
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
chars.forEach((c,i)=>{
 const b=document.createElement('button');b.className='roster-tab';b.id=`tab-${c.id}`;b.role='tab';b.setAttribute('aria-controls','character-stage');b.style.setProperty('--accent',c.color);b.innerHTML=`<small>AEROID-${c.code}</small><strong>${c.name}</strong>`;
 b.addEventListener('click',()=>select(i));
 b.addEventListener('keydown',e=>{let n;if(e.key==='ArrowRight')n=(i+1)%chars.length;if(e.key==='ArrowLeft')n=(i+chars.length-1)%chars.length;if(e.key==='Home')n=0;if(e.key==='End')n=chars.length-1;if(n!==undefined){e.preventDefault();select(n);roster.children[n].focus();}});roster.append(b);
});
function select(i,animate=true){
 selected=(i+chars.length)%chars.length;const c=chars[selected];
 [...roster.children].forEach((b,j)=>{b.setAttribute('aria-selected',j===selected?'true':'false');b.tabIndex=j===selected?0:-1;});
 stage.style.setProperty('--accent',c.color);stage.setAttribute('aria-labelledby',`tab-${c.id}`);
 const [l,t,w,h]=c.crop,ratio=(w*c.size[0])/(h*c.size[1]);
 stage.innerHTML=`<button class="character-visual reference-trigger" aria-label="${c.name}の公式リファレンスシートを見る"><span class="character-number" aria-hidden="true">${c.code}</span><div class="character-portrait" style="--portrait-ratio:${ratio};--sheet-width:${10000/w}%;--sheet-left:${-l/w*100}%;--sheet-top:${-t/h*100}%"><img class="portrait-sheet" src="assets/${c.id}.webp" alt="${c.name}の正面全身ビジュアル" loading="lazy"></div><span class="character-visual-label">AEROID-${c.code} / OFFICIAL VISUAL</span><span class="reference-hint">設定画を見る <b>↗</b></span></button><div class="character-caption"><span class="character-code">AEROID-${c.code}</span><h3>${c.name}</h3><p class="character-hook">${c.hook}</p><p class="character-summary">${c.summary}</p><div class="character-tags">${c.tags.map(x=>`<span>${x}</span>`).join('')}</div><div class="character-actions"><button class="button profile-button" id="open-reference">REFERENCE SHEET <span>↗</span></button><button class="profile-secondary" id="open-profile">プロフィール</button><button class="artist-listen" id="artist-listen">▶ 歌声を聴く <small>FULL SONG / ${catalog.filter(t=>t.artistId===c.id).length} TRACKS</small></button></div></div>`;
 document.querySelector('#character-index').textContent=String(selected+1).padStart(2,'0');
 stage.classList.remove('entering');if(animate){void stage.offsetWidth;stage.classList.add('entering');}
 stage.querySelector('.reference-trigger').addEventListener('click',()=>openReference(c));
 stage.querySelector('#open-reference').addEventListener('click',()=>openReference(c));
 stage.querySelector('#open-profile').addEventListener('click',()=>openProfile(c));
 stage.querySelector('#artist-listen').addEventListener('click',()=>document.dispatchEvent(new CustomEvent('aeroid:voice',{detail:{artist:c.id}})));
 if(animate&&window.innerWidth<761){const b=roster.children[selected];roster.scrollTo({left:b.offsetLeft-roster.offsetLeft-(roster.clientWidth-b.clientWidth)/2,behavior:'smooth'});}
}
function openProfile(c){
 opener=document.activeElement;dialog.style.setProperty('--accent',c.color);
 const facts=[['MUSIC',c.music],['ZONE MODE',c.zone],['CONNECTION',c.relation],['FULL TRACKS',catalog.filter(t=>t.artistId===c.id).map(t=>t.title).join(' ／ ')]].filter(x=>x[1]);
 document.querySelector('#dossier-content').innerHTML=`<div class="dossier-main"><div><span class="character-code">AEROID-${c.code}</span><h2 id="dossier-title">${c.name}</h2><h3>${c.hook}</h3><p>${c.story}</p><button class="dossier-music-link" id="dossier-listen">▶ ${c.name}のフル楽曲を聴く <span>↗</span></button></div><dl class="dossier-facts">${facts.map(([k,v])=>`<div><dt>${k}</dt><dd>${escapeHTML(v)}</dd></div>`).join('')}</dl></div><div class="reference-wrap"><div class="reference-label"><span>OFFICIAL CHARACTER REFERENCE</span><button id="profile-reference" class="profile-reference">拡大・保存 ↗</button></div><button class="profile-sheet-image" aria-label="${c.name}のリファレンスシートを拡大"><img src="assets/${c.reference||c.id+'.webp'}" alt="${c.name}の公式キャラクターリファレンスシート"></button></div>`;
 const viewSheet=()=>{dialog.close();openReference(c,true);};document.querySelector('#profile-reference').addEventListener('click',viewSheet);document.querySelector('.profile-sheet-image').addEventListener('click',viewSheet);
 document.querySelector('#dossier-listen').addEventListener('click',()=>{dialog.close();artistMusic(c.id);});
 dialog.showModal();dialog.scrollTop=0;document.body.classList.add('modal-open');document.querySelector('#close-dossier').focus();
}
const closeProfile=()=>dialog.close();
document.querySelector('#close-dossier').addEventListener('click',closeProfile);
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeProfile();}});
dialog.addEventListener('close',()=>{if(document.querySelector('#reference-viewer').open)return;document.body.classList.remove('modal-open');if(opener&&document.contains(opener))opener.focus();});
document.querySelector('#prev-character').addEventListener('click',()=>select(selected-1));document.querySelector('#next-character').addEventListener('click',()=>select(selected+1));
select(0,false);
const menu=document.querySelector('.menu-toggle'),mobile=document.querySelector('#mobile-nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','メニューを開く');mobile.hidden=true;document.body.classList.remove('menu-open');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く');mobile.hidden=!open;document.body.classList.toggle('menu-open',open);});
mobile.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mobile.hidden){closeMenu();menu.focus();}});window.addEventListener('resize',()=>{if(window.innerWidth>760)closeMenu();});
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));}else{document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));}
let ticking=false;const progress=document.querySelector('.reading-progress');window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?window.scrollY/max*100:0)+'%';ticking=false;});ticking=true;}},{passive:true});
