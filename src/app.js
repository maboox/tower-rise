
/* ================= sound ================= */
let AC=null;function getAC(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC}
let sfxBudget=0;
function tone(f,d,type,v,slide,delay){const a=getAC();if(!a)return;const t0=a.currentTime+(delay||0),o=a.createOscillator(),gn=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t0);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t0+d);gn.gain.setValueAtTime(.0001,t0);gn.gain.linearRampToValueAtTime(v||.12,t0+.008);gn.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(gn).connect(a.destination);o.start(t0);o.stop(t0+d+.05)}
function noise(d,v,f,type){const a=getAC();if(!a)return;const n=a.createBufferSource(),b=a.createBuffer(1,Math.max(1,a.sampleRate*d|0),a.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,2);n.buffer=b;const fl=a.createBiquadFilter();fl.type=type||'lowpass';fl.frequency.value=f||1500;const gn=a.createGain();gn.gain.value=v||.2;n.connect(fl).connect(gn).connect(a.destination);n.start()}
function sfx(k){if(!P.snd||sfxBudget>14)return;sfxBudget++;switch(k){
  case'bow':noise(.06,.05,3000,'highpass');break;case'tap':noise(.05,.08,2500,'bandpass');tone(500,.05,'square',.03,250);break;case'pop':tone(520+Math.random()*200,.06,'triangle',.05,900);break;
  case'fire':noise(.25,.12,900);break;case'boom':noise(.5,.3,400);tone(80,.4,'sine',.2,40);break;case'zap':noise(.15,.1,5000,'highpass');tone(1200,.1,'sawtooth',.03,300);break;
  case'snipe':noise(.08,.18,2000);tone(900,.12,'square',.04,200);break;case'thunk':tone(160,.12,'square',.08,80);break;case'freeze':[1200,1500,1800].forEach((f,i)=>tone(f,.3,'sine',.05,0,i*.05));break;
  case'heal':[523,659,784].forEach((f,i)=>tone(f,.35,'sine',.07,0,i*.08));break;case'roar':tone(110,.8,'sawtooth',.12,60);noise(.8,.15,600);break;
  case'wave':[392,523,659].forEach((f,i)=>tone(f,.18,'triangle',.08,0,i*.09));break;case'horn':tone(147,1.2,'sawtooth',.1,131);tone(220,1.2,'sawtooth',.06,196);break;
  case'clear':[523,659,784,1046].forEach((f,i)=>tone(f,.22,'triangle',.1,0,i*.08));break;case'fail':[392,330,262,196].forEach((f,i)=>tone(f,.3,'triangle',.1,0,i*.15));break;
  case'buy':tone(880,.08,'square',.05);tone(1320,.12,'square',.05,0,.06);break;case'coin':tone(1500,.07,'square',.03);tone(2000,.1,'square',.03,0,.05);break;case'click':tone(700,.04,'triangle',.05);break}}
setInterval(()=>sfxBudget=0,100);
// tiny looping music: medieval-ish pentatonic
let musT=null;function music(on){const a=getAC();if(!a)return;if(musT){clearInterval(musT);musT=null}if(!on)return;const sc=[0,2,4,7,9,12,14];let step=0;const base=220;
  musT=setInterval(()=>{if(!P.mus||document.hidden)return;const bar=Math.floor(step/8)%4,prog=[0,5,3,4][bar];const n=(step%8===0)?prog:sc[(step*3+bar)%7];if(step%2===0||Math.random()<.4)tone(base*Math.pow(2,(n+(step%8===0?-12:0))/12),.28,'triangle',.025);if(step%8===0)tone(base/2*Math.pow(2,prog/12),.9,'sine',.03);step++},260)}


/* ================= SVG icons ================= */
const SVG={
 coin:'<svg viewBox="0 0 40 40"><circle cx="20" cy="21" r="16" fill="#b8780b" stroke="#2a1b12" stroke-width="3"/><circle cx="20" cy="19" r="15" fill="url(#gc)" stroke="#2a1b12" stroke-width="3"/><circle cx="20" cy="19" r="9.5" fill="none" stroke="#c88a10" stroke-width="2.5"/><path d="M17 14h6M17 24h6M20 12v14" stroke="#a8700b" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="14" cy="12" rx="4" ry="2.2" fill="#fff" opacity=".7"/><defs><linearGradient id="gc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a0"/><stop offset="1" stop-color="#f0a818"/></linearGradient></defs></svg>',
 gem:'<svg viewBox="0 0 40 40"><path d="M8 15l6-8h12l6 8-12 19z" fill="url(#gg)" stroke="#2a1b12" stroke-width="3" stroke-linejoin="round"/><path d="M8 15h24M14 7l6 8 6-8M20 15v19" stroke="#2a1b12" stroke-width="1.6" opacity=".5" fill="none"/><path d="M12 14l4-5h4l-3 5z" fill="#fff" opacity=".75"/><defs><linearGradient id="gg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8f4ff"/><stop offset="1" stop-color="#2a8ae0"/></linearGradient></defs></svg>',
 flag:'<svg viewBox="0 0 40 40"><path d="M10 5v31" stroke="#2a1b12" stroke-width="5" stroke-linecap="round"/><path d="M10 5v31" stroke="#a8743f" stroke-width="2.5" stroke-linecap="round"/><path d="M12 6h20l-5 7 5 7H12z" fill="url(#gf)" stroke="#2a1b12" stroke-width="3" stroke-linejoin="round"/><defs><linearGradient id="gf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a7a"/><stop offset="1" stop-color="#c8302a"/></linearGradient></defs></svg>',
 heart:'<svg viewBox="0 0 40 40"><path d="M20 34S5 25 5 14.5C5 9 9 6 13.5 6c3 0 5.2 1.6 6.5 4 1.3-2.4 3.5-4 6.5-4C31 6 35 9 35 14.5 35 25 20 34 20 34z" fill="url(#gh)" stroke="#2a1b12" stroke-width="3" stroke-linejoin="round"/><ellipse cx="13" cy="13" rx="3.5" ry="2.4" fill="#fff" opacity=".7"/><defs><linearGradient id="gh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a8a"/><stop offset="1" stop-color="#d0302a"/></linearGradient></defs></svg>',
 mana:'<svg viewBox="0 0 40 40"><path d="M20 4C20 4 8 18 8 25a12 12 0 0024 0C32 18 20 4 20 4z" fill="url(#gm)" stroke="#2a1b12" stroke-width="3" stroke-linejoin="round"/><ellipse cx="15" cy="24" rx="3" ry="4.5" fill="#fff" opacity=".6"/><defs><linearGradient id="gm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8eaff"/><stop offset="1" stop-color="#2a6ad0"/></linearGradient></defs></svg>',
 skull:'<svg viewBox="0 0 40 40"><path d="M20 5c-8 0-13 5.5-13 12.5 0 4 2 6.5 4 8V31h18v-5.5c2-1.5 4-4 4-8C33 10.5 28 5 20 5z" fill="#f4efe0" stroke="#2a1b12" stroke-width="3" stroke-linejoin="round"/><circle cx="14.5" cy="18" r="3.6" fill="#b02a50"/><circle cx="25.5" cy="18" r="3.6" fill="#b02a50"/><path d="M15 31v-4M20 31v-4M25 31v-4" stroke="#2a1b12" stroke-width="2"/><path d="M12 2l3 5-5-1zM28 2l-3 5 5-1z" fill="#ffcf3f" stroke="#2a1b12" stroke-width="1.5"/></svg>',
 clock:'<svg viewBox="0 0 40 40"><circle cx="20" cy="21" r="14" fill="#fffbe8" stroke="#2a1b12" stroke-width="3"/><path d="M20 12v9l6 4" stroke="#2a1b12" stroke-width="3" stroke-linecap="round" fill="none"/></svg>',
 hammer:'<svg viewBox="0 0 40 40"><path d="M18 18l-11 13 3 3 13-11" fill="#a8743f" stroke="#2a1b12" stroke-width="3" stroke-linejoin="round"/><path d="M15 9l9-5 10 10-5 9z" fill="url(#gq)" stroke="#2a1b12" stroke-width="3" stroke-linejoin="round"/><defs><linearGradient id="gq" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef2f6"/><stop offset="1" stop-color="#8a96a6"/></linearGradient></defs></svg>',
 shield:'<svg viewBox="0 0 80 80"><path d="M40 4l30 10v22c0 20-14 33-30 40C24 69 10 56 10 36V14z" fill="url(#gs)" stroke="#2a1b12" stroke-width="4" stroke-linejoin="round"/><path d="M40 12l22 8v16c0 15-10 25-22 31-12-6-22-16-22-31V20z" fill="url(#gs2)" stroke="#2a1b12" stroke-width="2.5"/><path d="M28 50V34h5v-6h5v6h4v-6h5v6h5v16z" fill="#f0e6d0" stroke="#2a1b12" stroke-width="2.5" stroke-linejoin="round"/><path d="M37 50v-7a3 3 0 016 0v7" fill="#5a3820" stroke="#2a1b12" stroke-width="2"/><path d="M40 20v-6l8 3-8 3" fill="#e8453c" stroke="#2a1b12" stroke-width="2"/><defs><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a0"/><stop offset="1" stop-color="#e0901a"/></linearGradient><linearGradient id="gs2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6ab0ff"/><stop offset="1" stop-color="#2a5ac0"/></linearGradient></defs></svg>',
};
function fillSvg(root){(root||document).querySelectorAll('[data-svg]').forEach(e=>{if(!e.dataset.done){e.innerHTML=SVG[e.dataset.svg]||'';e.dataset.done=1}})}
const ICO=k=>`<span style="display:inline-flex;width:18px;height:18px;vertical-align:-4px">${SVG[k]}</span>`;

/* ================= UI ================= */
let toastT=0;function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),1600)}
function banner(a,b,cls){const e=$('#banner');e.className=cls||'';void e.offsetWidth;e.querySelector('b').textContent=a;e.querySelector('small').textContent=b||'';e.classList.add('on');e.querySelector('small').style.display=b?'':'none';clearTimeout(banner.t);banner.t=setTimeout(()=>e.classList.remove('on'),1800)}
let cutT=0;function cutIn(id){const h=heroDef(id),el=$('#cutin');el.style.setProperty('--rc',RARITY[h.r]);const c=el.querySelector('canvas').getContext('2d');c.clearRect(0,0,168,168);c.drawImage(portrait(id,84),0,0);el.querySelector('b').textContent=SKILL_STR[LANG][h.sk.id][0];el.querySelector('small').textContent=hn(id)[0]+' · '+SKILL_STR[LANG][h.sk.id][1];el.classList.add('on');clearTimeout(cutT);cutT=setTimeout(()=>el.classList.remove('on'),1100)}
function applyI18n(){document.documentElement.lang=LANG;document.documentElement.dir=LANG==='fa'?'rtl':'ltr';$$('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));$('#lang').textContent=LANG==='fa'?'EN':'فا'}
const hn=id=>HERO_STR[LANG][id];
const PORTRAIT=new Map();
function portrait(id,size){const k=id+size;if(PORTRAIT.has(k))return PORTRAIT.get(k);const c=document.createElement('canvas');c.width=c.height=size*2;const g=c.getContext('2d');const h=heroDef(id);
  const gr=g.createLinearGradient(0,0,0,size*2);gr.addColorStop(0,'#fff6e0');gr.addColorStop(1,RARITY[h.r]);g.fillStyle=gr;g.fillRect(0,0,size*2,size*2);g.scale(size*2/100,size*2/100);drawHumanoid(g,46,150,58,{skin:'#fde7c8',...h.spec},{t:1,dir:1,noShadow:1});PORTRAIT.set(k,c);return c}
function buildSkills(){const box=$('#skills');box.innerHTML='';if(!G)return;const sc=slotCount(P.castleL);
  for(let i=0;i<sc;i++){const id=P.slots[i];if(!id)continue;const h=heroDef(id);const b=document.createElement('button');b.className='sk';b.dataset.i=i;b.style.setProperty('--rc',RARITY[h.r]);b.title=SKILL_STR[LANG][h.sk.id][0]+' — '+SKILL_STR[LANG][h.sk.id][1];
    const c=document.createElement('canvas');c.width=c.height=128;c.getContext('2d').drawImage(portrait(id,64),0,0);b.appendChild(c);b.insertAdjacentHTML('beforeend',`<div class="cd"></div><div class="cdt txtO"></div><span class="key">${box.children.length+1}</span><span class="mp">${ICO('mana')}${h.sk.mp}</span>`);
    b.onclick=()=>{getAC();if(!castSkill(i,true))sfx('click')};box.appendChild(b)}}
function updateHud(){if(!G)return;$('#gGold').textContent=fmt(P.gold);$('#gGems').textContent=fmt(P.gems);
  $('#gWave').textContent=G.mode==='raid'?t('boss'):`${t('wave')} ${NUMFA(G.wave)}`;
  const hpP=clamp(G.hp/G.mhp*100,0,100)+'%';$('#hpBar .fill').style.width=hpP;$('#hpBar .lag').style.width=hpP;{const tot=(G.waveTotal||1),left=G.queue.length+G.enemies.filter(e=>!e.dead&&!e.rival).length;$('#gWaveP').style.width=(G.mode==='main'||G.mode==='duel'?clamp((1-left/tot)*100,0,100):0)+'%'}$('#hpTxt').textContent=`${fmt(G.hp)} / ${fmt(G.mhp)}`;
  const mm=manaMax();$('#mpBar .fill').style.width=clamp(G.mp/mm*100,0,100)+'%';$('#mpTxt').textContent=`${Math.floor(G.mp)} / ${mm}`;
  const bb=$('#bossBar');if(G.mode==='raid'){bb.classList.remove('hide');const r=Net.raid;const left=Math.max(0,r.hp-r.dealt);{const w=clamp(left/r.hp*100,0,100)+'%';bb.querySelector('.fill').style.width=w;bb.querySelector('.lag').style.width=w}$('#bossName').textContent='🐉 '+BOSS_STR[LANG].ogre;$('#bossTxt').textContent=fmt(left)}
  else if(G.bossRef&&!G.bossRef.dead){bb.classList.remove('hide');{const w=clamp(G.bossRef.hp/G.bossRef.mhp*100,0,100)+'%';bb.querySelector('.fill').style.width=w;bb.querySelector('.lag').style.width=w}$('#bossName').textContent='👑 '+BOSS_STR[LANG][G.bossRef.type];$('#bossTxt').textContent=fmt(G.bossRef.hp)}else bb.classList.add('hide');
  const tb=$('#timerBar');if(G.timer>0){tb.classList.remove('hide');const tot=G.mode==='duel'?240:180;tb.querySelector('.fill').style.width=G.timer/tot*100+'%';$('#timerTxt').textContent=Math.ceil(G.timer)+'s'}else tb.classList.add('hide');
  $$('#skills .sk').forEach(b=>{const id=P.slots[+b.dataset.i];if(!id)return;const h=heroDef(id),cd=G.skillCd[id]||0;b.querySelector('.cd').style.setProperty('--p',(cd/h.sk.cd*100)+'%');b.querySelector('.cdt').textContent=cd>0?Math.ceil(cd):'';b.classList.toggle('ready',cd<=0&&G.mp>=h.sk.mp);b.classList.toggle('nomp',G.mp<h.sk.mp)});
  $('#bSpeed').textContent='×'+P.speed;$('#bSpeed').classList.toggle('on',P.speed>1);$('#bAuto').classList.toggle('on',P.autoSkill);$('#upDot').classList.toggle('hide',!(G.mode==='main'&&anyAffordable()));
  $('#bSpeed').classList.toggle('hide',G.mode!=='main');$('#bPause').classList.toggle('hide',G.mode!=='main');
  $('#bNext').classList.toggle('hide',!(G.mode==='main'&&G.state==='clear'&&!P.autoNext));$('#bUpgrade').classList.toggle('hide',G.mode!=='main');
  if(G.mode==='duel'){$('#duelHud').classList.remove('hide');const o=Net.opp||{};$('#oppName').textContent=o.name||'?';$('#oppWave').textContent=`${t('wave')} ${NUMFA(o.wave||'-')}`;$('#oppBar .fill').style.width=((o.hp??1)*100)+'%';$('#raidBar .fill').style.width=G.raidMeter+'%';$('#bSendRaid').disabled=G.raidMeter<100}else $('#duelHud').classList.add('hide')}

/* ---------- upgrade modal ---------- */
let tab='castle';
function openModal(tb){tab=tb||tab;$('#modal').classList.remove('hide');renderModal();sfx('click')}
function closeModal(){$('#modal').classList.add('hide');buildSkills()}
function costBtn(cost,act,label,cur){const can=(cur==='gems'?P.gems:P.gold)>=cost;return`<button class="btn ${cur==='gems'?'blue':''} ${can?'can':''}" data-act="${act}" ${can?'':'disabled'}>${label?label+' ':''}${ICO(cur==='gems'?'gem':'coin')} <span class="ltr">${fmt(cost)}</span></button>`}
function renderModal(){const tabs=['castle','heroes','towers','village','ach','settings'];$('#tabs').innerHTML=tabs.map(k=>`<button class="tab ${k===tab?'on':''}" data-tab="${k}">${{castle:'🏰',heroes:'🦸',towers:'🗼',village:'🏘️',ach:'🏆',settings:'⚙️'}[k]} ${t(k)}</button>`).join('');
  $$('#tabs .tab').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;renderModal();sfx('click')});let h='';
  if(tab==='castle'){const L=P.castleL;const cd=(ic,title,chip,stats,btn,can)=>`<div class="card ${can?'can':''}"><div class="top"><div class="ic">${ic}</div><div><h4>${title} <span class="chip">${chip}</span></h4>${stats}</div></div><div class="row">${btn}</div></div>`;
    const st=(a,b)=>`<div class="stat"><span class="ltr">${a}</span>${b!=null?` <span>→</span> <span class="up ltr">${b}</span>`:''}</div>`;
    h+=`<div class="section">🏰 ${t('castle')}</div><div class="grid">`+
    cd('🏰',t('castleL'),NUMFA(L),st('❤ '+fmt(castleHpOf(L)),fmt(castleHpOf(L+1)))+st('🦸 '+slotCount(L)+'/9',slotCount(L+1)>slotCount(L)?slotCount(L+1)+'/9':null),costBtn(castleCost(L),'castle',t('upgrade')),P.gold>=castleCost(L))+
    cd('🏹',t('archerN'),P.archerN,st('🏹 '+P.archerN,P.archerN+1),P.archerN>=40?`<b>${t('max')}</b>`:costBtn(archerNCost(),'archerN',t('hire')),P.archerN<40&&P.gold>=archerNCost())+
    cd('🎯',t('archerD'),t('lvl')+' '+P.archerL,st('⚔ '+fmt(archerDmg()),fmt(archerDmg()*1.14)),costBtn(archerCost(),'archerL',t('upgrade')),P.gold>=archerCost())+
    cd('👆',t('tapD'),t('lvl')+' '+P.tapL,st('⚔ '+fmt(tapDmg()),fmt(tapDmg()*1.16)),costBtn(tapCost(),'tapL',t('upgrade')),P.gold>=tapCost())+
    cd(ICO('mana').replace('18px','30px').replace('18px','30px'),t('manaMax'),manaMax(),st('🔷 '+manaMax(),manaMax()+20),costBtn(manaCost(),'manaL',t('upgrade')),P.gold>=manaCost())+'</div>'}
  if(tab==='heroes'){const sc=slotCount(P.castleL),placed=P.slots.slice(0,sc).filter(Boolean).length;h+=`<p class="sub">🦸 ${placed}/${sc} ${t('slots')}</p><div class="grid">`;
    for(const hd of HEROES){const own=P.heroes[hd.id],l=own||1,nm=hn(hd.id),sk=SKILL_STR[LANG][hd.sk.id];const locked=hd.unlock&&P.best<hd.unlock;const onC=P.slots.includes(hd.id);
      const stars=Math.min(5,1+Math.floor(l/10));h+=`<div class="card hcard ${onC?'can':''}" style="${locked?'opacity:.55;filter:grayscale(.6)':''}"><div class="portrait" data-por="${hd.id}" style="--rc:${RARITY[hd.r]}"></div><div class="info"><h4>${nm[0]} <span class="chip r${hd.r}">${['','★','★★','★★★','★★★★'][hd.r]}</span> ${own?`<span class="chip">${t('lvl')} ${l}</span>`:''}</h4>${own?`<div class="stars">${'★'.repeat(stars)}${'☆'.repeat(5-stars)}</div>`:''}<p>${nm[1]} · ⚔ ${fmt(heroDmg(hd,l))}</p><p>✨ ${sk[0]}: ${sk[1]} (🔷${hd.sk.mp})</p><div class="row">`;
      if(locked)h+=`<span class="chip">🔒 ${t('unlockAt')} ${NUMFA(hd.unlock)}</span>`;else if(!own)h+=costBtn(hd.cost,'hbuy:'+hd.id,t('buy'));else{h+=costBtn(heroUpCost(hd,l),'hup:'+hd.id,'⬆');h+=`<button class="btn ${onC?'gray':'green'}" data-act="hslot:${hd.id}">${onC?t('remove'):t('place')}</button>`}
      h+='</div></div></div>'}h+='</div>'}
  if(tab==='towers'){h+='<div class="grid">';PADS.forEach((x,i)=>{const tw=P.towers[i];h+=`<div class="card"><h4>📍 ${LANG==='fa'?'سکو':'Pad'} ${NUMFA(i+1)}</h4>`;
      if(tw){h+=`<p><b>${t(tw.type)}</b> · ${t('lvl')} ${tw.l} · ⚔ ${fmt(towerDmg(tw.type,tw.l))}</p><p>${t('d_'+tw.type)}</p><div class="row">${costBtn(towerUpCost(tw.type,tw.l),'tup:'+i,'⬆')}<button class="btn gray" data-act="tsell:${i}">✕</button></div>`}
      else{h+='<div class="row" style="flex-direction:column;align-items:stretch">';for(const k in TOWERS){const lk=P.best<TOWERS[k].unlock;h+=lk?`<span class="chip">🔒 ${t(k)} · ${t('unlockAt')} ${NUMFA(TOWERS[k].unlock)}</span>`:`<div class="row" style="margin:2px 0;justify-content:space-between"><span title="${t('d_'+k)}"><b>${t(k)}</b></span>${costBtn(TOWERS[k].cost,'tbuy:'+i+':'+k,t('build'))}</div>`}h+='</div>'}h+='</div>'});h+='</div>'}
  if(tab==='village'){h+=`<p class="sub">⛏ ${fmt(mineRate())} 🪙 ${t('perMin')} · ⏳ ${2+P.village.treasury}h</p><div class="grid">`;for(const k in VILLAGE){const l=P.village[k],mx=VILLAGE[k].max;h+=`<div class="card"><h4>${{mine:'⛏️',farm:'🌾',well:'🔷',forge:'🔨',treasury:'🏦',barracks:'🛡️'}[k]} ${t(k)} <span class="chip">${t('lvl')} ${l}</span></h4><p>${t('d_'+k)}</p><div class="row">${mx&&l>=mx?`<b>${t('max')}</b>`:costBtn(villCost(k),'vil:'+k,l?t('upgrade'):t('build'))}</div></div>`}h+='</div>'}
  if(tab==='ach'){h+='<div class="grid">';for(const a of ACH){const v=achVal(a.k),done=v>=a.n,got=P.ach[a.id];h+=`<div class="card" style="${got?'opacity:.55':''}"><h4>${got?'✅':done?'🎁':'🏆'} ${ACH_STR[LANG][a.k](NUMFA(a.n))}</h4><p>${NUMFA(Math.min(v,a.n))}/${NUMFA(a.n)} · 💎${a.g}</p><div class="row">${!got&&done?`<button class="btn green" data-act="ach:${a.id}">${t('claim')}</button>`:''}</div></div>`}h+='</div>'}
  if(tab==='settings'){h+=`<div class="grid"><div class="card"><label class="row"><input type="checkbox" id="oSnd" ${P.snd?'checked':''}> ${t('sound')}</label><label class="row"><input type="checkbox" id="oMus" ${P.mus?'checked':''}> ${t('music')}</label><label class="row"><input type="checkbox" id="oNext" ${P.autoNext?'checked':''}> ${t('autoNext')}</label></div>
    <div class="card"><div class="row"><button class="btn" data-act="lang">🌐 ${t('lang')}</button><button class="btn blue" data-act="export">⬇ ${t('exportSave')}</button><button class="btn blue" data-act="import">⬆ ${t('importSave')}</button></div><div class="row"><button class="btn gray" data-act="menu">🏠 ${t('back')}</button><button class="btn red" data-act="reset">${t('reset')}</button></div><p>${t('best')}: ${NUMFA(P.best)} · 🧟 ${fmt(P.kills)}</p></div></div><input type="file" id="impFile" class="hide" accept=".json,application/json">`}
  $('#mBody').innerHTML=h;
  $$('[data-por]').forEach(d=>{const c=portrait(d.dataset.por,37);const cc=document.createElement('canvas');cc.width=cc.height=74;cc.style.width=cc.style.height='100%';cc.getContext('2d').drawImage(c,0,0);d.appendChild(cc)});
  $$('#mBody [data-act]').forEach(b=>b.onclick=()=>doAct(b.dataset.act));
  const os=$('#oSnd');if(os){os.onchange=e=>{P.snd=e.target.checked;save()};$('#oMus').onchange=e=>{P.mus=e.target.checked;save();music(P.mus)};$('#oNext').onchange=e=>{P.autoNext=e.target.checked;save()};$('#impFile').onchange=importSave}}
function spend(c){if(P.gold<c){toast(t('noGold'));return false}P.gold-=c;sfx('buy');return true}
function doAct(a){const [k,x,y]=a.split(':');
  switch(k){
    case'castle':if(spend(castleCost(P.castleL))){P.castleL++;if(G){const r=G.hp/G.mhp;G.mhp=castleHpOf(P.castleL);G.hp=Math.min(G.mhp,G.mhp*Math.max(r,0)+(castleHpOf(P.castleL)-castleHpOf(P.castleL-1)))}checkAch()}break;
    case'archerN':if(spend(archerNCost())){P.archerN++;if(G)G.archT.push(0)}break;
    case'archerL':if(spend(archerCost()))P.archerL++;break;case'tapL':if(spend(tapCost()))P.tapL++;break;case'manaL':if(spend(manaCost()))P.manaL++;break;
    case'hbuy':{const h=heroDef(x);if(spend(h.cost)){P.heroes[x]=1;const sc=slotCount(P.castleL);const fi=P.slots.findIndex((s,i)=>!s&&i<sc);if(fi>=0)P.slots[fi]=x;checkAch()}break}
    case'hup':{const h=heroDef(x);if(spend(heroUpCost(h,P.heroes[x])))P.heroes[x]++;break}
    case'hslot':{const i=P.slots.indexOf(x);if(i>=0)P.slots[i]=null;else{const sc=slotCount(P.castleL);const fi=P.slots.findIndex((s,j)=>!s&&j<sc);if(fi<0){toast(t('slotFull'));return}P.slots[fi]=x}sfx('click');break}
    case'tbuy':if(spend(TOWERS[y].cost))P.towers[+x]={type:y,l:1};break;
    case'tup':{const tw=P.towers[+x];if(spend(towerUpCost(tw.type,tw.l)))tw.l++;break}
    case'tsell':{const tw=P.towers[+x];P.gold+=Math.round(TOWERS[tw.type].cost*.5);P.towers[+x]=null;break}
    case'vil':if(spend(villCost(x)))P.village[x]++;break;
    case'ach':{const ac=ACH.find(q=>q.id===x);if(ac&&!P.ach[x]&&achVal(ac.k)>=ac.n){P.ach[x]=1;P.gems+=ac.g;sfx('clear')}break}
    case'lang':$('#lang').onclick();break;case'export':exportSave();break;case'import':$('#impFile').click();return;
    case'menu':closeModal();toMenu();return;case'reset':if(confirm(t('confirmReset'))){localStorage.removeItem(SAVE_KEY);P=newSave();closeModal();toMenu()}return;
  }save();renderModal();updateHud()}
function anyAffordable(){const g=P.gold;if(g>=castleCost(P.castleL)||g>=archerCost()||(P.archerN<40&&g>=archerNCost()))return true;for(const id of P.slots){if(id&&g>=heroUpCost(heroDef(id),P.heroes[id]))return true}return false}
function achVal(k){return k==='wave'?P.best:k==='kills'?P.kills:k==='bosses'?P.bosses:k==='heroes'?Object.keys(P.heroes).length:k==='castle'?P.castleL:k==='duelWins'?P.duelWins:k==='raidWins'?P.raidWins:0}
function checkAch(){}
function exportSave(){save();const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(P)],{type:'application/json'}));a.download='tower-rise-'+new Date().toISOString().slice(0,10)+'.json';a.click()}
async function importSave(e){const f=e.target.files[0];if(!f)return;try{const o=JSON.parse(await f.text());if(typeof o.gold!=='number'||!o.heroes)throw 0;P=Object.assign(newSave(),o);save();toast(t('importOk'));closeModal();toMenu()}catch(x){toast(t('importBad'))}}

/* ================= flow ================= */
let running=false;
function show(id){$$('.screen').forEach(s=>s.classList.toggle('hide',s.id!=='s-'+id));$('#lang').classList.toggle('hide',id==='none')}
function toMenu(){running=false;Net.leave();G=null;$('#hud').classList.add('hide');$('#rotate').classList.remove('need');show('menu');$('#menuBest').innerHTML=`<span class="chip">${ICO('flag')} ${t('best')}: ${NUMFA(P.best)}</span><span class="chip">${ICO('coin')} ${fmt(P.gold)}</span><span class="chip">${ICO('gem')} ${fmt(P.gems)}</span>`;demoBattle()}
function enterBattle(mode,opts){newBattle(mode,opts);running=true;show('none');$('#hud').classList.remove('hide');$('#rotate').classList.add('need');buildSkills();updateHud();getAC();music(P.mus);
  if(mode==='main'&&!localStorage.getItem('gc-tip')){setTimeout(()=>toast(t('tapHint')),1800);try{localStorage.setItem('gc-tip','1')}catch(e){}}}
function demoBattle(){newBattle('demo',{wave:Math.max(3,Math.min(P.best,30))});G.mode='demo';}
function offlineIncome(){const el=(Date.now()-(P.savedAt||Date.now()))/1000;if(el<60||!mineRate())return;const cap=(2+P.village.treasury)*3600;const g=Math.round(mineRate()/60*Math.min(el,cap));if(g>0){P.gold+=g;save();setTimeout(()=>banner(t('offline'),`+${fmt(g)} 🪙`),600)}}
function daily(){const d=new Date().toISOString().slice(0,10);if(P.daily===d)return;P.daily=d;const g=Math.round(100*goldMul(P.best));P.gold+=g;P.gems+=10;save();setTimeout(()=>banner(t('daily'),`+${fmt(g)} 🪙  +10 💎`),1500)}

/* ---------- input ---------- */
let holding=false;
cv.addEventListener('pointerdown',e=>{getAC();if(!running||!G)return;const [x,y]=toGame(e.clientX,e.clientY);
  // pads / hero slots open upgrades (main mode)
  if(G.mode==='main'){for(let i=0;i<3;i++){if(Math.abs(x-PADS[i])<50&&Math.abs(y-GROUND)<40&&!P.towers[i]){openModal('towers');return}}
    if(x<360&&y<GROUND-60&&y>castleTopY()-150){const sc=slotCount(P.castleL);for(let i=0;i<sc;i++){const [hx,hy]=heroPos(i);if(Math.abs(x-hx)<28&&y<hy+5&&y>hy-95){openModal('heroes');return}}}}
  if(x>360){G.tapHold={x,y};tapFire(x,y);holding=true}});
cv.addEventListener('pointermove',e=>{if(holding&&G){const [x,y]=toGame(e.clientX,e.clientY);G.tapHold={x,y}}});
const up=()=>{holding=false;if(G)G.tapHold=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',up);
addEventListener('keydown',e=>{if(!running||!G||e.target.tagName==='INPUT')return;const n=parseInt(e.key);if(n>=1&&n<=9){const ids=[...$$('#skills .sk')];if(ids[n-1])ids[n-1].click()}if(e.key==='u')openModal();if(e.key==='Escape')$('#modal').classList.contains('hide')?openModal('settings'):closeModal();if(e.key===' '){e.preventDefault();P.speed=P.speed%3+1}});

/* ---------- loop ---------- */
let last=performance.now(),hudT=0,saveT=0,paused=false;
function loop(now){requestAnimationFrame(loop);let dt=Math.min(.05,(now-last)/1000);last=now;
  if(G&&!paused&&!(G.mode==='main'&&!$('#modal').classList.contains('hide')&&false)){const sp=G.mode==='main'||G.mode==='demo'?P.speed:1;const steps=sp;for(let i=0;i<steps;i++)tick(dt);
    if(G.mode==='demo'){if(G.state==='fail'||G.hp<G.mhp*.3){G.hp=G.mhp}if(G.state==='clear'&&G.stateT>2)startWave(G.wave+1)}}
  render(now,dt);hudT+=dt;if(hudT>.1&&running){hudT=0;updateHud();Net.tick()}
  saveT+=dt;if(saveT>10){saveT=0;if(running&&G&&G.mode==='main')save()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});addEventListener('pagehide',save);

/* ---------- end screens (multiplayer) ---------- */
function endScreen(title,lines,reward){running=false;$('#hud').classList.add('hide');if(reward)P.gems+=reward;save();
  $('#endBox').innerHTML=`<div class="logo" style="font-size:40px">${title}</div>${lines.map(l=>`<p class="sub">${l}</p>`).join('')}${reward?`<p class="big">+${reward} 💎</p>`:''}<button class="bigbtn green" id="eMenu">🏠 ${t('back')}</button>`;show('end');$('#eMenu').onclick=toMenu}

/* ================= networking (Trystero P2P) ================= */
async function loadTrystero(){if(window.__GC_FAKE)return window.__GC_FAKE;const imp=u=>Promise.race([import(u),sleep(15000).then(()=>{throw new Error('timeout')})]);
  const inl=document.getElementById('trystero-lib');if(inl&&inl.textContent.length>1000)return imp(URL.createObjectURL(new Blob([inl.textContent],{type:'text/javascript'})));
  try{return await imp(new URL('lib/trystero.min.js',location.href).href)}catch(e){}try{return await imp('https://esm.run/trystero@0.27.0')}catch(e){}return imp('https://esm.sh/trystero@0.27.0')}
const Net={room:null,mode:null,isHost:false,code:'',peers:new Map(),act:{},opp:null,raid:{hp:1,dealt:0,parts:{}},sendT:0,
  async open(code,host){$('#lobby').classList.remove('hide');$('#lobbyCode').textContent=code;$('#netStatus').textContent=t('connecting');$('#nStart').classList.toggle('hide',!host);
    let mod;try{mod=await loadTrystero()}catch(e){$('#netStatus').textContent=t('p2pFail');return}
    this.leave(true);this.code=code;this.isHost=host;this.peers.clear();
    const room=mod.joinRoom({appId:'towerrise-p2p-v1',relayUrls:['wss://relay.damus.io','wss://nos.lol','wss://relay.primal.net','wss://relay.nostr.band','wss://nostr.mom','wss://relay.snort.social','wss://offchain.pub'],relayRedundancy:7,identity:'none'},'tr-'+this.mode+'-'+code);this.room=room;
    const mk=n=>{const a=room.makeAction(n);if(Array.isArray(a))return{send:(d,to)=>a[0](d,to),on:cb=>a[1]((d,p)=>cb(d,p))};return{send:(d,to)=>a.send(d,to?{target:to}:undefined),on:cb=>a.onMessage((d,c)=>cb(d,c&&(c.peerId||c.userId)))}};
    for(const n of['hello','start','st','army','dead','dmg','rhp','rend'])this.act[n]=mk(n);
    const pid=x=>typeof x==='string'?x:(x&&(x.peerId||x.userId));
    room.onPeerJoin(x=>{this.act.hello.send({name:myName(),host:this.isHost,power:powerScore()},pid(x));this.renderLobby()});
    room.onPeerLeave(x=>{const id=pid(x);this.peers.delete(id);this.renderLobby();if(running&&G&&G.mode==='duel'){endDuel(true)}});
    this.act.hello.on((d,id)=>{this.peers.set(id,{name:String(d.name||'?').slice(0,16),host:!!d.host,power:d.power});this.renderLobby()});
    this.act.start.on((d,id)=>{if(this.isHost)return;this.begin(d)});
    this.act.st.on((d,id)=>{this.opp=Object.assign(this.opp||{},{wave:d.w,hp:d.hp,name:(this.peers.get(id)||{}).name})});
    this.act.army.on(d=>{if(!G||G.mode!=='duel')return;banner(t('incoming'),'⚔');sfx('horn');for(let i=0;i<d.n;i++)setTimeout(()=>G&&spawnEnemy(i%3?'runner':'grunt',{rival:1,wave:G.wave,hpMul:.9,x:1530+i*6}),i*120)});
    this.act.dead.on(()=>{if(G&&G.mode==='duel'&&!G.over)endDuel(true)});
    this.act.dmg.on((d,id)=>{if(!this.isHost)return;this.raid.parts[id]=d.total});
    this.act.rhp.on(d=>{if(this.isHost)return;this.raid.dealt=d.dealt;this.raid.hp=d.hp});
    this.act.rend.on(d=>{if(this.isHost)return;endRaid(d.win)});
    $('#netStatus').textContent=t('waiting');try{history.replaceState(null,'',location.pathname+'#'+this.mode+'='+code)}catch(e){}this.renderLobby()},
  renderLobby(){$('#lobbyList').innerHTML=[`<div class="card" style="padding:6px">👤 ${esc(myName())} <span class="chip">${t('you')}</span></div>`,...[...this.peers.values()].map(p=>`<div class="card" style="padding:6px">👤 ${esc(p.name)}</div>`)].join('');
    const n=this.peers.size;$('#nStart').disabled=!this.isHost||(this.mode==='duel'?n!==1:n<1||n>3)},
  start(){if(!this.isHost)return;let d;if(this.mode==='duel')d={mode:'duel',wave:5};else{const n=this.peers.size+1,lvl=Math.max(5,P.best);d={mode:'raid',wave:lvl,hp:Math.round(BOSSES[0].hp*hpMul(lvl)*n*4.5)}}this.act.start.send(d);this.begin(d)},
  begin(d){this.opp={name:([...this.peers.values()][0]||{}).name,wave:d.wave,hp:1};this.raid={hp:d.hp||1,dealt:0,parts:{}};
    enterBattle(d.mode,{wave:d.wave,timer:d.mode==='duel'?240:180});
    if(d.mode==='raid'){G.queue=[{type:'boss',boss:'ogre',at:1.5,infinite:1}];for(let i=0;i<40;i++)G.queue.push({type:['grunt','runner','shield','archer'][i%4],at:4+i*4})}},
  tick(){if(!this.room||!G||!running)return;this.sendT+=.1;if(this.sendT<.5)return;this.sendT=0;
    if(G.mode==='duel')this.act.st.send({w:G.wave,hp:G.hp/G.mhp});
    if(G.mode==='raid'){if(this.isHost){this.raid.parts.self=G.raidDmg;this.raid.dealt=Object.values(this.raid.parts).reduce((a,b)=>a+b,0);this.act.rhp.send({dealt:this.raid.dealt,hp:this.raid.hp});if(this.raid.dealt>=this.raid.hp&&!G.over){this.act.rend.send({win:1});endRaid(1)}}else this.act.dmg.send({total:G.raidDmg})}},
  raidTimeout(){if(this.isHost){this.act.rend.send({win:0});endRaid(0)}else setTimeout(()=>{if(G&&!G.over)endRaid(0)},3000)},
  send(n,d){if(this.act[n])this.act[n].send(d)},
  leave(silent){if(this.room){try{this.room.leave()}catch(e){}}this.room=null;this.peers.clear()}};
const myName=()=>($('#nameIn').value.trim()||P.name||(LANG==='fa'?'سردار':'Lord')).slice(0,16);
function powerScore(){return Math.round(P.castleL*10+P.archerL*3+Object.values(P.heroes).reduce((a,b)=>a+b,0)*2)}
function endDuel(win){if(!G||G.over)return;G.over=true;if(win===null){const o=Net.opp||{};win=G.wave>(o.wave||0)||(G.wave===(o.wave||0)&&G.hp/G.mhp>=(o.hp??0))}
  if(win)P.duelWins++;endScreen(win?'🏆 '+t('youWin'):'💀 '+t('youLose'),[`${t('wave')} ${NUMFA(G.wave)} · ${t('opponent')}: ${NUMFA((Net.opp||{}).wave||'-')}`],win?15:3)}
function endRaid(win){if(!G||G.over)return;G.over=true;if(win)P.raidWins++;endScreen(win?'🐉 '+t('raidWin'):'⏳ '+t('raidLose'),[`${t('dmgDealt')}: ${fmt(G.raidDmg)}`],win?30:5)}
$('#bSendRaid').onclick=()=>{if(G&&G.raidMeter>=100){G.raidMeter=0;Net.send('army',{n:6+Math.floor(G.wave/3)});sfx('horn');toast('⚔')}};

/* ---------- wiring ---------- */
function boot(){fillSvg();resize();applyI18n();
  $('#lang').onclick=()=>{LANG=LANG==='fa'?'en':'fa';try{localStorage.setItem('gc-lang',LANG)}catch(e){}PORTRAIT.clear();applyI18n();if(!$('#modal').classList.contains('hide'))renderModal();buildSkills();if(!running)toMenu()};
  $('#mPlay').onclick=()=>{enterBattle('main')};
  $('#mDuel').onclick=()=>{Net.mode='duel';$('#netTitle').textContent='⚔ '+t('duel');$('#netSub').textContent=t('duelSub');$('#lobby').classList.add('hide');show('net')};
  $('#mRaid').onclick=()=>{Net.mode='raid';$('#netTitle').textContent='🐉 '+t('raid');$('#netSub').textContent=t('raidSub');$('#lobby').classList.add('hide');show('net')};
  $('#nBack').onclick=()=>{Net.leave();toMenu()};$('#nameIn').value=P.name||'';$('#nameIn').onchange=e=>{P.name=e.target.value.trim().slice(0,16);save()};
  $('#nHost').onclick=()=>Net.open(Array.from({length:5},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.random()*32|0]).join(''),true);
  $('#nJoin').onclick=()=>{const c=$('#codeIn').value.trim().toUpperCase();if(c.length>=3)Net.open(c,false)};$('#nStart').onclick=()=>Net.start();
  $('#nCopy').onclick=()=>{const u=location.href.split('#')[0]+'#'+Net.mode+'='+Net.code;navigator.clipboard?navigator.clipboard.writeText(u).then(()=>toast('✔')):prompt('',u)};
  $('#bUpgrade').onclick=()=>openModal();$('#mClose').onclick=closeModal;$('#modal').onclick=e=>{if(e.target.id==='modal')closeModal()};
  $('#bSpeed').onclick=()=>{P.speed=P.speed%3+1;if(G&&G.mode!=='main')P.speed=1;sfx('click')};$('#bAuto').onclick=()=>{P.autoSkill=!P.autoSkill;sfx('click')};
  $('#bPause').onclick=()=>{if(G&&G.mode==='main'){paused=!paused;$('#bPause').textContent=paused?'▶':'⏸';if(paused)openModal('settings')}};
  $('#bNext').onclick=()=>{if(G&&G.state==='clear')startWave(G.wave+1)};
  const _close=closeModal;closeModal=function(){_close();if(paused){paused=false;$('#bPause').textContent='⏸'}};
  offlineIncome();daily();
  const m=location.hash.match(/^#(duel|raid)=([A-Z0-9]+)/i);toMenu();if(m){(m[1]==='duel'?$('#mDuel'):$('#mRaid')).click();$('#codeIn').value=m[2].toUpperCase()}
  requestAnimationFrame(loop)}
