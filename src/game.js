
/* ================= persistent save ================= */
const SAVE_KEY='gc-save-v1';
function newSave(){return{v:1,gold:120,gems:10,wave:1,best:1,castleL:1,archerN:3,archerL:0,tapL:0,manaL:0,towers:[null,null,null],heroes:{arin:1},slots:['arin',null,null,null,null,null,null,null,null],
  village:{mine:0,farm:0,well:0,forge:0,treasury:0,barracks:0},kills:0,bosses:0,ach:{},daily:'',autoNext:true,autoSkill:true,speed:1,savedAt:Date.now(),duelWins:0,raidWins:0,snd:true,mus:true,name:''}}
let P=load()||newSave();
function load(){try{const s=localStorage.getItem(SAVE_KEY);if(!s)return null;const o=JSON.parse(s);return Object.assign(newSave(),o)}catch(e){return null}}
function save(){P.savedAt=Date.now();try{localStorage.setItem(SAVE_KEY,JSON.stringify(P))}catch(e){}}

/* ================= formulas ================= */
const castleHpOf=L=>Math.round(500*(1+.3*(L-1))*Math.pow(1.06,L-1));
const castleCost=L=>Math.round(120*Math.pow(1.22,L-1));
const slotCount=L=>Math.min(9,3+Math.floor((L-1)/4));
const archerDmg=()=>4*Math.pow(1.14,P.archerL)*(1+heroPassive('buff'));
const archerCost=()=>Math.round(50*Math.pow(1.17,P.archerL));
const archerNCost=()=>Math.round(80*Math.pow(1.32,P.archerN-3));
const tapDmg=()=>12*Math.pow(1.16,P.tapL);
const tapCost=()=>Math.round(40*Math.pow(1.2,P.tapL));
const manaMax=()=>100+20*P.manaL;
const manaCost=()=>Math.round(100*Math.pow(1.3,P.manaL));
const manaRegen=()=>3*(1+.2*P.village.well)*(1+heroPassive('mana'));
const heroDef=id=>HEROES.find(h=>h.id===id);
const heroDmg=(h,l)=>h.dmg*(1+.25*(l-1))*Math.pow(1.04,l-1)*(1+.08*P.village.forge);
const heroUpCost=(h,l)=>Math.round((20+h.cost*.04)*Math.pow(1.17,l));
const towerDmg=(tp,l)=>TOWERS[tp].dmg*Math.pow(1.2,l-1);
const towerUpCost=(tp,l)=>Math.round(TOWERS[tp].cost*.6*Math.pow(1.25,l));
const villCost=(k)=>Math.round(VILLAGE[k].cost*Math.pow(VILLAGE[k].k,P.village[k]));
const mineRate=()=>P.village.mine?20*P.village.mine*Math.pow(1.12,P.village.mine):0; // per minute
const hpMul=w=>(1+.32*(w-1))*Math.pow(1.06,w-1);
const dmgMul=w=>(1+.15*(w-1))*Math.pow(1.035,w-1);
const goldMul=w=>(1+.22*(w-1))*Math.pow(1.045,w-1);
function heroPassive(kind){let s=0;for(const id of P.slots){if(!id)continue;const h=heroDef(id);if(h.atk===kind){const l=P.heroes[id]||1;s+=kind==='buff'?.12+.012*l:kind==='gold'?.1+.012*l:kind==='mana'?.25+.02*l:0}}return s}

/* ================= battle state ================= */
let G=null;
function newBattle(mode,opts){
  const L=P.castleL;opts=opts||{};
  G={mode,wave:opts.wave||P.wave,t:0,hp:castleHpOf(L),mhp:castleHpOf(L),mp:manaMax()*.5,enemies:[],allies:[],proj:[],parts:[],nums:[],queue:[],spawnT:0,state:'fight',stateT:0,
    heroT:{},skillCd:{},buffs:{},archT:[],towerT:[0,0,0],tapCd:0,shake:0,hitT:0,shield:0,eid:1,bossRef:null,kills:0,goldGain:0,raidMeter:0,timer:opts.timer||0,opp:opts.opp||null,decals:[],corpses:[],dim:0,raidDmg:0,raidSent:0,soldierT:0,biome:0,
    over:false};
  for(let i=0;i<P.archerN;i++)G.archT.push(Math.random()*1.4);
  startWave(G.wave);return G}
function biomeOf(w){return Math.floor((w-1)/10)%BIOMES.length}
function startWave(w){G.wave=w;G.state='fight';G.queue=[];const boss=w%10===0;const n=Math.min(70,10+Math.floor(w*1.1));const pool=[['grunt',10]];
  if(w>=2)pool.push(['runner',5]);if(w>=3)pool.push(['archer',4]);if(w>=4)pool.push(['shield',4]);if(w>=5)pool.push(['bat',4]);if(w>=6)pool.push(['skeleton',5]);if(w>=7)pool.push(['brute',1.5]);if(w>=8)pool.push(['slime',3]);if(w>=9)pool.push(['catapult',1.2]);if(w>=10)pool.push(['healer',2]);if(w>=12)pool.push(['ghost',3]);if(w>=15)pool.push(['golem',.8]);
  const tot=pool.reduce((s,p)=>s+p[1],0);const cnt=boss?Math.ceil(n*.5):n;
  for(let i=0;i<cnt;i++){let r=Math.random()*tot,tp='grunt';for(const [k,wt] of pool){r-=wt;if(r<=0){tp=k;break}}G.queue.push({type:tp,at:i*(G.mode==='duel'?.6:Math.max(.35,1.3-w*.01))+Math.random()*.4})}
  if(boss){const b=BOSSES[(w/10-1)%BOSSES.length];G.queue.push({type:'boss',boss:b.id,at:cnt*.5+2})}
  G.waveTotal=G.queue.length;G.spawnT=0;const nb=biomeOf(w);if(nb!==G.biome||!BGC){G.biome=nb;makeBG()}
  if(G.mode==='main'){banner(boss?t('bossWave'):`${t('wave')} ${NUMFA(w)}`,boss?BOSS_STR[LANG][BOSSES[(w/10-1)%BOSSES.length].id]:'');sfx(boss?'horn':'wave')}}
function spawnEnemy(type,opts){opts=opts||{};const w=opts.wave||G.wave;let d,boss=false;
  if(type==='boss'){d=BOSSES.find(b=>b.id===opts.boss);boss=true}else d=EN[type];
  const hp=Math.round(d.hp*hpMul(w)*(opts.hpMul||1)*(G.mode==='duel'?.8:1));
  const e={id:G.eid++,type:boss?opts.boss:type,boss,x:1530+(Math.random()*30),y:d.fly?380+Math.random()*120:GROUND+Math.random()*90-10,hp,mhp:hp,spd:d.spd*(.9+Math.random()*.2),dmg:d.dmg*dmgMul(w),gold:(boss?120:d.gold)*goldMul(w),
    fly:!!d.fly,range:d.range||0,armor:d.armor||0,heal:d.heal,split:d.split,phase:d.phase,siege:d.siege,summon:d.summon,sz:d.sz,state:'walk',atkT:0,t:Math.random()*6,slowT:0,slow:0,frozenT:0,rootT:0,curseT:0,hitT:0,dotT:0,dot:0,rival:opts.rival,small:opts.small};
  if(opts.x!=null)e.x=opts.x;if(opts.small){e.sz*=.65;e.hp=e.mhp=Math.round(hp*.4)}
  if(opts.infinite){e.infinite=1;e.hp=e.mhp=1e15}
  if(boss){G.bossRef=e;G.shake=10}
  G.enemies.push(e);return e}
const CASTLE_FRONT=440;

/* ---------- damage ---------- */
function hurt(e,dmg,src){if(!e||e.dead)return 0;if(e.phase&&e.phaseOn&&src!=='tap'&&src!=='bolt')return 0;
  let m=1-e.armor*(src==='pierce'||src==='snipe'?.4:1);if(e.curseT>0)m*=1.25;if(G.buffs.hex>0)m*=1.6;dmg*=m;
  if(G.mode==='raid'&&e.boss){G.raidDmg+=dmg}
  e.hp-=dmg;e.hitT=.12;if(G.parts.length<600)G.parts.push({k:'hit',x:e.x+(Math.random()-.5)*16,y:e.y-(e.fly?0:e.sz*(e.boss?2.4:1.1))+(Math.random()-.5)*16,vx:0,vy:0,life:.18,max:.18,r:Math.random()});
  if(dmg>=1)addNum(e.x,e.y-(e.fly?20:e.sz*1.9*(e.boss?2.4:1)),dmg,src==='crit'?'#ff5a4a':src==='tap'?'#ffe066':src==='fire'?'#ffb070':src==='ice'?'#bff4ff':src==='bolt'?'#d0fbff':'#fff',src==='crit');
  if(e.hp<=0&&!e.infinite)killEnemy(e);return dmg}
function killEnemy(e){if(e.dead)return;e.dead=true;G.kills++;P.kills++;G.corpses.push({type:e.type,boss:e.boss,fly:e.fly,x:e.x,y:e.y,sz:e.sz,t:e.t*3,life:.9,max:.9});if(G.corpses.length>40)G.corpses.shift();
  const gm=(1+heroPassive('gold'))*(G.buffs.rush>0?3:1);const gold=Math.round(e.gold*gm*(e.rival?.3:1));
  if(G.mode==='main'){P.gold+=gold;G.goldGain+=gold;for(let i=0;i<Math.min(6,1+Math.floor(gold/40));i++)coin(e.x,e.y-30)}
  if(G.mode==='duel'){G.raidMeter=Math.min(100,G.raidMeter+(e.boss?40:3+e.mhp/hpMul(G.wave)/30))}
  puff(e.x,e.y-(e.fly?0:e.sz),e.boss?3:1,e.type==='skeleton'||e.type==='ghost'?'#eee':e.type==='slime'||e.type==='titanSlime'?'#7fe0ff':'#9fd17a');
  if(e.split&&!e.small){for(let k=0;k<(e.boss?4:2);k++)spawnEnemy(e.boss?'slime':'slime',{x:e.x+k*20,small:!e.boss,hpMul:e.boss?1.2:1})}
  if(e.boss){G.bossRef=null;G.shake=16;if(G.mode==='main'){P.bosses++;const gm2=5+Math.floor(G.wave/10)*2;P.gems+=gm2;floatText(e.x,e.y-150,`+${gm2} 💎`,'#7fe8ff')}sfx('boom')}
  // necromancer raise
  if(P.slots.includes('kerm')&&!e.boss&&Math.random()<.18&&G.allies.length<10)spawnAlly('skel',e.x)
  sfx('pop')}
function castleHit(dmg){if(G.shield>0)dmg*=.3;G.hp-=dmg;G.hitT=.25;G.shake=Math.max(G.shake,3);addNum(260,GROUND-200,dmg,'#ff5d6c');if(G.hp<=0&&G.state==='fight'){G.hp=0;onCastleFall()}}
function onCastleFall(){G.state='fail';G.stateT=0;sfx('fail');for(const e of G.enemies)e.flee=true;if(G.mode==='main')banner(t('waveFail'),t('retry')+'…');if(G.mode==='duel'){Net.send('dead',{wave:G.wave});endDuel(false)}}

/* ---------- allies ---------- */
function spawnAlly(kind,x){const w=G.wave;const base=kind==='knight'?{hp:120,dmg:14}:kind==='skel'?{hp:50,dmg:8}:{hp:80,dmg:9};const l=kind==='knight'?(P.heroes.bardia||1):kind==='skel'?(P.heroes.kerm||1):P.village.barracks;
  const m=(1+.22*l)*Math.pow(1.05,l)*(1+.25*(w-1)*.5);G.allies.push({kind,x:x||CASTLE_FRONT-10,y:GROUND+20+Math.random()*60,hp:base.hp*m,mhp:base.hp*m,dmg:base.dmg*m,spd:80,t:Math.random()*6,atkT:0,state:'walk'})}

/* ---------- projectiles ---------- */
function shoot(kind,x,y,target,o){o=o||{};const p={kind,x0:x,y0:y,x,y,target,tx:target?target.x:o.tx,ty:target?target.y-(target.fly?0:target.sz*1.1):o.ty,p:0,dur:o.dur||.55,arc:o.arc==null?60:o.arc,dmg:o.dmg||0,splash:o.splash||0,src:o.src||kind,eff:o.eff,rot:0};G.proj.push(p);return p}
function lineShot(kind,x,y,dmg,o){const sp=o&&o.vx||900;let vx=sp,vy=0;const e=frontEnemy();if(e&&kind==='star'){const ty=e.y-(e.fly?0:e.sz);const d=Math.hypot(e.x-x,ty-y)||1;vx=sp*(e.x-x)/d;vy=sp*(ty-y)/d;if(vx<sp*.3){vx=sp*.3}}G.proj.push({kind,line:1,x,y,vx,vy,dmg,hit:new Set(),life:2,src:'pierce',y0:y,pierce:o&&o.pierce||99})}
function frontEnemy(maxX){let b=null;for(const e of G.enemies){if(e.dead||e.flee)continue;if(maxX&&e.x>maxX)continue;if(!b||e.x<b.x)b=e}return b}
function randomEnemy(){const l=G.enemies.filter(e=>!e.dead&&!e.flee&&e.x<1500);return l[Math.floor(Math.random()*l.length)]}
function enemiesNear(x,y,r){return G.enemies.filter(e=>!e.dead&&Math.hypot(e.x-x,(e.y-(e.fly?0:e.sz))-y)<r)}
function splashAt(x,y,r,dmg,src,eff){for(const e of enemiesNear(x,y,r)){hurt(e,dmg,src);if(eff)applyEff(e,eff)}}
function applyEff(e,eff){if(eff==='slow'){e.slowT=2;e.slow=.45}if(eff==='curse'){e.curseT=4;e.dot=Math.max(e.dot,e.mhp*.01);e.dotT=4}if(eff==='root'){e.rootT=1.2}if(eff==='burn'){e.dot=Math.max(e.dot,(e.mhp*.006)+2);e.dotT=3}}

/* ---------- heroes ---------- */
function heroPos(i){return heroSlotPos(i,P.castleL)}
function heroAttack(i,id){const h=heroDef(id),l=P.heroes[id]||1,d=heroDmg(h,l);const [hx,hy]=heroPos(i);const sx=hx+18,sy=hy-50;const e=frontEnemy();
  G.heroAnim=G.heroAnim||{};G.heroAnim[i]=.25;
  switch(h.atk){
    case'arrow':if(e)shoot('arrow',sx,sy,e,{dmg:d});break;
    case'fire':if(e)shoot('fire',sx,sy,e,{dmg:d,splash:75,dur:.7,arc:80,eff:'burn'});break;
    case'ice':if(e)shoot('ice',sx,sy,e,{dmg:d,dur:.5,arc:30,eff:'slow'});break;
    case'bolt':if(e){let cur=e,hit=new Set(),pts=[[sx,sy]];for(let k=0;k<3+Math.floor(l/10);k++){if(!cur)break;hit.add(cur);pts.push([cur.x,cur.y-(cur.fly?0:cur.sz)]);hurt(cur,d*(1-k*.15),'bolt');let nb=null,bd=220;for(const o of G.enemies){if(o.dead||hit.has(o))continue;const dd=Math.hypot(o.x-cur.x,o.y-cur.y);if(dd<bd){bd=dd;nb=o}}cur=nb}bolt(pts);sfx('zap')}break;
    case'heal':if(G.hp<G.mhp){G.hp=Math.min(G.mhp,G.hp+d*3);floatText(sx,sy-20,'+'+fmt(d*3),'#7dff9a');sparkle(sx,sy,'#ffe066')}else if(e)shoot('holy',sx,sy,e,{dmg:d*1.4,dur:.4,arc:10});break;
    case'bomb':if(e)shoot('bomb',sx,sy,e,{dmg:d,splash:95,dur:.95,arc:180});break;
    case'pierce':lineShot('star',sx,sy+20,d,{vx:1100});break;
    case'snipe':{let tg=null;for(const o of G.enemies)if(!o.dead&&!o.flee&&o.x<1500&&(!tg||o.hp>tg.hp))tg=o;if(tg){const crit=Math.random()<.3;hurt(tg,d*(crit?2.5:1),crit?'crit':'snipe');tracer(sx,sy,tg.x,tg.y-(tg.fly?0:tg.sz));sfx('snipe')}break}
    case'buff':if(e)shoot('note',sx,sy,e,{dmg:d,dur:.6,arc:40});break;
    case'gold':if(e)shoot('coinP',sx,sy,e,{dmg:d,dur:.5,arc:50});break;
    case'curse':if(e)shoot('curse',sx,sy,e,{dmg:d,dur:.6,arc:30,eff:'curse'});break;
    case'summon':if(G.allies.filter(a=>a.kind==='knight').length<4)spawnAlly('knight');else if(e)shoot('arrow',sx,sy,e,{dmg:d*.5});break;
    case'mana':if(e)shoot('mana',sx,sy,e,{dmg:d,dur:.5,arc:20});G.mp=Math.min(manaMax(),G.mp+1+l*.05);break;
    case'root':if(e)shoot('leafP',sx,sy,e,{dmg:d,dur:.6,arc:40,eff:'root'});break;
    case'necro':if(e)shoot('skull',sx,sy,e,{dmg:d,dur:.6,arc:30});break;
    case'breath':if(e){const x0=e.x;for(const o of G.enemies)if(!o.dead&&Math.abs(o.x-x0)<130&&!o.flee)hurt(o,d,'fire');flameCone(sx,sy,x0,e.y);sfx('fire')}break;
  }
  if(['arrow','buff','gold','curse','mana','root','necro','ice','holy'].includes(h.atk))sfx('bow')}
function castSkill(i,manual){const id=P.slots[i];if(!id||G.state!=='fight')return false;const h=heroDef(id);const l=P.heroes[id]||1,d=heroDmg(h,l);if((G.skillCd[id]||0)>0||G.mp<h.sk.mp)return false;
  G.mp-=h.sk.mp;G.skillCd[id]=h.sk.cd;if(manual&&typeof cutIn==='function'){G.dim=.8;cutIn(id)}const [hx,hy]=heroPos(i);sparkle(hx,hy-50,RARITY[h.r]);floatText(hx+(i%3-1)*30+40,hy-100-(i%3)*28,SKILL_STR[LANG][h.sk.id][0],'#ffe066',true);
  const all=()=>G.enemies.filter(e=>!e.dead&&!e.flee&&e.x<1520);
  switch(h.sk.id){
    case'rain':for(let k=0;k<30;k++)setTimeout(()=>{if(!G)return;const e=randomEnemy();if(e)shoot('arrow',hx+20+Math.random()*40,hy-80-Math.random()*60,e,{dmg:d*3,dur:.6,arc:140})},k*60);break;
    case'meteor':{let best=null,bn=-1;for(const e of all()){const n=enemiesNear(e.x,e.y,160).length;if(n>bn){bn=n;best=e}}if(best)shoot('meteor',best.x-300,-100,best,{dmg:d*12,splash:170,dur:.9,arc:0,eff:'burn'});break}
    case'freeze':for(const e of all()){e.frozenT=3;hurt(e,d*2,'ice')}flash('#bff4ff');sfx('freeze');break;
    case'sanct':G.hp=Math.min(G.mhp,G.hp+G.mhp*.3);G.shield=5;flash('#fff2a8');sfx('heal');break;
    case'bigbomb':{const e=frontEnemy();if(e)shoot('bomb',hx,hy-60,e,{dmg:d*15,splash:230,dur:1.1,arc:260,big:1});break}
    case'storm':for(let k=0;k<12;k++)setTimeout(()=>{if(!G)return;const e=randomEnemy();if(e){hurt(e,d*5,'bolt');bolt([[e.x+(Math.random()-.5)*60,-20],[e.x,e.y-(e.fly?0:e.sz)]]);G.shake=4;sfx('zap')}},k*230);break;
    case'headshot':for(const e of all()){if(!e.boss&&e.hp<e.mhp*.35)hurt(e,e.hp+1,'crit');else if(e.boss)hurt(e,d*10,'crit')}flash('#ffdddd');sfx('snipe');break;
    case'hymn':G.buffs.hymn=6;flash('#ffd6ff');break;
    case'clones':G.buffs.clones=6;break;
    case'rush':G.buffs.rush=8;flash('#fff2a8');break;
    case'hex':G.buffs.hex=8;flash('#e0c0ff');break;
    case'charge':for(let k=0;k<5;k++)setTimeout(()=>G&&spawnAlly('knight',CASTLE_FRONT-20-k*10),k*120);break;
    case'surge':G.mp=Math.min(manaMax(),G.mp+60);for(const k in G.skillCd)G.skillCd[k]*=.7;break;
    case'wrath':for(const e of all()){e.rootT=2.5;e.dot=Math.max(e.dot,d*.8);e.dotT=3}flash('#c8ffb0');break;
    case'army':for(let k=0;k<6;k++)spawnAlly('skel',CASTLE_FRONT+k*30);break;
    case'dragon':G.dragonFly={t:0,d};sfx('roar');break;
  }
  return true}

/* ================= tick ================= */
function tick(dt){if(!G||G.over)return;G.t+=dt;
  for(const k in G.buffs)G.buffs[k]=Math.max(0,G.buffs[k]-dt);G.shield=Math.max(0,G.shield-dt);G.hitT=Math.max(0,G.hitT-dt);G.shake=Math.max(0,G.shake-dt*30);
  for(const k in G.skillCd)G.skillCd[k]=Math.max(0,G.skillCd[k]-dt);
  G.mp=Math.min(manaMax(),G.mp+manaRegen()*dt);
  if(G.mode!=='raid'&&G.mode!=='duel'&&mineRate())P.gold+=mineRate()/60*dt;
  if(G.timer>0){G.timer-=dt;if(G.timer<=0){G.timer=0;if(G.mode==='duel')endDuel(null);if(G.mode==='raid')Net.raidTimeout()}}
  // spawning
  if(G.state==='fight'){G.spawnT+=dt;for(let i=G.queue.length-1;i>=0;i--){if(G.spawnT>=G.queue[i].at){const q=G.queue[i];G.queue.splice(i,1);spawnEnemy(q.type,{boss:q.boss,infinite:q.infinite})}}
    if(!G.queue.length&&!G.enemies.some(e=>!e.dead&&!e.rival)&&G.mode!=='raid'&&!G.enemies.some(e=>!e.dead))waveClear()}
  else{G.stateT+=dt;if(G.state==='clear'&&G.stateT>(G.mode==='duel'?1:2.2)&&(P.autoNext||G.mode!=='main')){startWave(G.wave+1)}
    if(G.state==='fail'&&G.stateT>2.6&&G.mode==='main'){G.enemies=[];G.proj=[];G.allies=[];G.hp=G.mhp;G.mp=manaMax()*.5;startWave(Math.max(1,G.wave- (G.wave%10===0?0:0)))}}
  // heroes
  const spd=(G.buffs.hymn>0?2:1);
  P.slots.forEach((id,i)=>{if(!id||i>=slotCount(P.castleL))return;const h=heroDef(id);let rate=h.rate/spd;if(id==='kage'&&G.buffs.clones>0)rate/=3;G.heroT[i]=(G.heroT[i]||Math.random()*rate)-dt;
    if(G.heroT[i]<=0&&G.state==='fight'&&(G.enemies.some(e=>!e.dead&&!e.flee&&e.x<1520)||h.atk==='heal'&&G.hp<G.mhp)){G.heroT[i]=rate;heroAttack(i,id)}
    if(P.autoSkill&&G.state==='fight'&&G.enemies.filter(e=>!e.dead&&e.x<1400).length>=(h.sk.id==='sanct'?0:3)&&(h.sk.id!=='sanct'||G.hp<G.mhp*.6))castSkill(i)});
  if(G.heroAnim)for(const k in G.heroAnim)G.heroAnim[k]=Math.max(0,G.heroAnim[k]-dt);
  // archers
  const ad=archerDmg();for(let i=0;i<G.archT.length;i++){G.archT[i]-=dt*spd;if(G.archT[i]<=0){G.archT[i]=1.4+Math.random()*.3;const e=frontEnemy(1450);if(e&&G.state==='fight'){const [ax,ay]=archerPos(i);shoot('arrow',ax+10,ay-40,e,{dmg:ad,dur:.6+Math.random()*.2,arc:90+Math.random()*40});if(i%3===0)sfx('bow')}}}
  // towers
  P.towers.forEach((tw,i)=>{if(!tw)return;G.towerT[i]-=dt*spd;const d=towerDmg(tw.type,tw.l),x=PADS[i];
    if(tw.type==='frost'){for(const e of G.enemies)if(!e.dead&&e.x<x+420&&!e.fly){e.slowT=Math.max(e.slowT,.3);e.slow=Math.max(e.slow,.35)}}
    if(G.towerT[i]>0||G.state!=='fight')return;const e=frontEnemy(1450);if(!e)return;G.towerT[i]=TOWERS[tw.type].rate;
    if(tw.type==='ballista'){lineShot('bolt',x+30,GROUND-80,d,{vx:1300});G.towerAnim=G.towerAnim||[];G.towerAnim[i]=.3;sfx('thunk')}
    if(tw.type==='flame')shoot('fire',x,GROUND-150,e,{dmg:d,splash:80,dur:.6,arc:70,eff:'burn'});
    if(tw.type==='frost')shoot('ice',x,GROUND-130,e,{dmg:d,dur:.45,arc:30,eff:'slow'});
    if(tw.type==='tesla'){let cur=e,hit=new Set(),pts=[[x,GROUND-125]];for(let k=0;k<4;k++){if(!cur)break;hit.add(cur);pts.push([cur.x,cur.y-(cur.fly?0:cur.sz)]);hurt(cur,d,'bolt');let nb=null,bd=200;for(const o of G.enemies){if(o.dead||hit.has(o))continue;const dd=Math.hypot(o.x-cur.x,o.y-cur.y);if(dd<bd){bd=dd;nb=o}}cur=nb}bolt(pts);sfx('zap')}
    if(tw.type==='mortar'){let far=null;for(const o of G.enemies)if(!o.dead&&!o.fly&&o.x<1500&&(!far||o.x>far.x))far=o;if(far)shoot('shell',x,GROUND-100,far,{dmg:d,splash:130,dur:1.2,arc:300});sfx('thunk')}});
  // barracks soldiers
  if(P.village.barracks&&G.state==='fight'&&G.mode!=='raid'){G.soldierT-=dt;if(G.soldierT<=0){G.soldierT=Math.max(3,9-.4*P.village.barracks);if(G.allies.length<8)spawnAlly('soldier')}}
  // dragon skill
  if(G.dragonFly){const df=G.dragonFly;df.t+=dt;df.x=-200+df.t*900;for(const e of G.enemies)if(!e.dead&&!e.dragoned&&e.x<df.x){e.dragoned=1;hurt(e,df.d*8,'fire');applyEff(e,'burn')}if(Math.random()<.8)G.parts.push({k:'fire',x:df.x-40,y:420+Math.random()*30,vx:-60,vy:120+Math.random()*80,life:.8,max:.8,r:14});if(df.x>1800){G.dragonFly=null;for(const e of G.enemies)e.dragoned=0}}
  // enemies
  for(const e of G.enemies){if(e.dead)continue;e.t+=dt;e.hitT=Math.max(0,e.hitT-dt);
    if(e.dotT>0){e.dotT-=dt;e.hp-=e.dot*dt;if(e.hp<=0&&!e.infinite){killEnemy(e);continue}}
    if(e.curseT>0)e.curseT-=dt;if(e.phase){e.phaseOn=(e.t%3)>2.1}
    if(e.flee){e.x+=e.spd*1.6*dt;e.fade=(e.fade||0)+dt;continue}
    if(e.frozenT>0){e.frozenT-=dt;continue}if(e.rootT>0){e.rootT-=dt;continue}
    let sp=e.spd*(e.slowT>0?1-e.slow:1);if(e.slowT>0)e.slowT-=dt;
    if(e.heal&&e.t%3<dt){for(const o of enemiesNear(e.x,e.y,180))if(o!==e&&o.hp<o.mhp){o.hp=Math.min(o.mhp,o.hp+o.mhp*.08);sparkle(o.x,o.y-o.sz,'#7dff9a')}}
    if(e.summon&&e.t%6<dt&&G.enemies.length<80){for(let k=0;k<3;k++)spawnEnemy('skeleton',{x:e.x+20+k*15})}
    // blocking by allies
    let blocker=null;if(!e.fly)for(const a of G.allies){if(a.hp>0&&a.x<e.x&&e.x-a.x<38){blocker=a;break}}
    const stopX=e.range?CASTLE_FRONT+e.range*.62:(e.fly?CASTLE_FRONT-30:CASTLE_FRONT+(e.id%5)*9);
    if(blocker){e.state='atk';e.atkT-=dt;if(e.atkT<=0){e.atkT=1;blocker.hp-=e.dmg;blocker.hitT=.12}}
    else if(e.x>stopX){e.state='walk';e.x-=sp*dt}
    else{e.state='atk';e.atkT-=dt;if(e.atkT<=0){e.atkT=e.siege?3:e.boss?1.6:1.1;
      if(e.range){shoot(e.siege?'rock':'earrow',e.x-20,e.y-(e.fly?0:e.sz*1.3),null,{tx:300+Math.random()*60,ty:GROUND-120-Math.random()*200,dur:e.siege?1.2:.7,arc:e.siege?220:60,dmg:e.dmg,src:'enemy'})}
      else castleHit(e.dmg)}}}
  G.enemies=G.enemies.filter(e=>!e.dead&&!(e.fade>3));
  // allies
  for(const a of G.allies){a.t+=dt;a.hitT=Math.max(0,(a.hitT||0)-dt);let tg=null;for(const e of G.enemies){if(!e.dead&&!e.fly&&!e.flee&&e.x>a.x-10&&e.x-a.x<45){tg=e;break}}
    if(tg){a.state='atk';a.atkT-=dt;if(a.atkT<=0){a.atkT=.8;hurt(tg,a.dmg,'ally')}}else{a.state='walk';if(a.x<1480)a.x+=a.spd*dt}}
  G.allies=G.allies.filter(a=>{if(a.hp<=0){puff(a.x,a.y-30,1,'#ddd');return false}return true});
  // projectiles
  for(const p of G.proj){if(p.line){p.x+=p.vx*dt;p.y+=(p.vy||0)*dt;if(p.y>GROUND+60)p.vy=0;p.life-=dt;for(const e of G.enemies){if(e.dead||p.hit.has(e)||e.fly&&p.kind!=='star')continue;if(Math.abs(e.x-p.x)<26&&Math.abs((e.y-(e.fly?0:e.sz))-p.y)<(p.kind==='star'?45:70)){p.hit.add(e);hurt(e,p.dmg,'pierce');if(p.hit.size>=p.pierce)p.life=0}}if(p.x>1650)p.life=0;continue}
    p.p+=dt/p.dur;if(p.target&&!p.target.dead){p.tx=p.target.x;p.ty=p.target.y-(p.target.fly?0:p.target.sz*1.1)}
    p.trail=p.trail||[];p.trail.push([p.x,p.y]);if(p.trail.length>(p.kind==='arrow'||p.kind==='earrow'?4:7))p.trail.shift();const k=Math.min(1,p.p);const nx=lerp(p.x0,p.tx,k),ny=lerp(p.y0,p.ty,k)-Math.sin(k*Math.PI)*p.arc;p.rot=Math.atan2(ny-p.y,nx-p.x);p.x=nx;p.y=ny;
    if(p.kind==='fire'||p.kind==='meteor'||p.kind==='curse'||p.kind==='skull'||p.kind==='mana')if(Math.random()<.7)G.parts.push({k:p.kind==='curse'?'purple':p.kind==='skull'?'green':p.kind==='mana'?'blue':'fire',x:p.x,y:p.y,vx:(Math.random()-.5)*40,vy:(Math.random()-.5)*40,life:.4,max:.4,r:p.kind==='meteor'?18:8});
    if(p.p>=1){p.done=1;impact(p)}}
  G.proj=G.proj.filter(p=>!p.done&&!(p.line&&p.life<=0));
  // particles & numbers
  for(const q of G.parts){q.life-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.g)q.vy+=q.g*dt;if(q.k==='coin'){q.vx+=(q.tx-q.x)*dt*3;q.vy+=(q.ty-q.y)*dt*3;q.vx*=.92;q.vy*=.92;if(Math.hypot(q.tx-q.x,q.ty-q.y)<30)q.life=0}}
  G.parts=G.parts.filter(q=>q.life>0);if(G.parts.length>700)G.parts.splice(0,G.parts.length-700);
  for(const c of G.corpses)c.life-=dt;G.corpses=G.corpses.filter(c=>c.life>0);for(const d of G.decals)d.life-=dt;G.decals=G.decals.filter(d=>d.life>0);
  for(const n of G.nums){n.life-=dt;n.y-=40*dt}G.nums=G.nums.filter(n=>n.life>0);if(G.nums.length>80)G.nums.splice(0,G.nums.length-80);
  if(G.tapHold&&G.tapCd<=0)tapFire(G.tapHold.x,G.tapHold.y);G.tapCd-=dt;
}
function impact(p){
  if(p.src==='enemy'){castleHit(p.dmg);puff(p.tx,p.ty,.6,'#c9a878');return}
  if(p.splash){splashAt(p.tx,p.ty,p.splash,p.dmg,p.kind==='ice'?'ice':'fire',p.eff);boom(p.tx,p.ty,p.splash,p.kind==='bomb'||p.kind==='shell'?'#ffb347':p.kind==='meteor'?'#ff6a2a':'#ff8a3a');if(p.big||p.kind==='meteor')G.shake=14;else G.shake=Math.max(G.shake,p.kind==='bomb'||p.kind==='shell'?5:2);sfx(p.kind==='fire'?'fire':'boom');return}
  if(p.target&&!p.target.dead){hurt(p.target,p.dmg,p.src);if(p.eff)applyEff(p.target,p.eff);if(p.kind==='tapbolt'){sparkle(p.tx,p.ty,'#ffe066')}}
  else if(p.kind==='tapbolt'){splashAt(p.tx,p.ty,40,p.dmg*.5,'tap')}
  if(p.kind==='ice')for(let i=0;i<5;i++)G.parts.push({k:'ice',x:p.tx,y:p.ty,vx:(Math.random()-.5)*160,vy:-Math.random()*120,g:300,life:.5,max:.5,r:4});
}
function waveClear(){if(G.state!=='fight')return;G.state='clear';G.stateT=0;G.enemies=[];
  if(G.mode==='main'){const bonus=Math.round(15*goldMul(G.wave)*(1+.1*P.village.farm));P.gold+=bonus;G.goldGain+=bonus;P.wave=G.wave+1;P.best=Math.max(P.best,P.wave);banner(t('waveClear'),`+${fmt(bonus)} 🪙`);sfx('clear');checkAch();save()}}

/* ---------- player tap ---------- */
function tapFire(x,y){if(!G||G.state!=='fight'||G.tapCd>0)return;G.tapCd=.16;let best=null,bd=90;for(const e of G.enemies){if(e.dead)continue;const d=Math.hypot(e.x-x,(e.y-(e.fly?0:e.sz))-y);if(d<bd){bd=d;best=e}}
  const top=castleTopY();shoot('tapbolt',300,top+60,best,{tx:x,ty:y,dmg:tapDmg(),dur:.22,arc:10,src:'tap'});sfx('tap')}
function castleTopY(){return GROUND-150*castleFloors(P.castleL)-30}
function archerPos(i){const cols=5,row=Math.floor(i/cols),col=i%cols;return[40+col*30+row*8,GROUND+18+row*24]}

/* ---------- fx helpers ---------- */
function addNum(x,y,v,col,big){const l=big?1.1:.8;G.nums.push({x:x+(Math.random()-.5)*24,y,v:typeof v==='number'?fmt(Math.max(1,v))+(big?'!':''):v,col,life:l,max:l,big,crit:big})}
function floatText(x,y,txt,col,big){G.nums.push({x,y,v:txt,col,life:1.6,max:1.6,big:true,txt:1})}
function puff(x,y,sc,col){for(let i=0;i<10*sc;i++){const a=Math.random()*6.28,s=60+Math.random()*120*sc;G.parts.push({k:'puff',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,life:.5,max:.5,r:(6+Math.random()*8)*sc,col})}for(let i=0;i<3*sc;i++)G.parts.push({k:'star',x,y,vx:(Math.random()-.5)*200,vy:-100-Math.random()*150,g:400,life:.7,max:.7,r:7})}
function sparkle(x,y,col){for(let i=0;i<10;i++){const a=Math.random()*6.28;G.parts.push({k:'spark',x,y,vx:Math.cos(a)*120,vy:Math.sin(a)*120,life:.5,max:.5,r:3,col})}}
function boom(x,y,r,col){G.parts.push({k:'flash',x,y,vx:0,vy:0,life:.25,max:.25,r:r*1.2});G.decals.push({x,y:Math.max(y,GROUND-20)+10,r:r*.7,life:6});if(G.decals.length>20)G.decals.shift();for(let i=0;i<Math.min(12,r/10);i++){const a=-Math.random()*Math.PI;G.parts.push({k:'debris',x,y,vx:Math.cos(a)*(150+Math.random()*250),vy:Math.sin(a)*(200+Math.random()*250),g:900,life:.9,max:.9,r:3+Math.random()*5,col:['#7a6a5a','#5a4a3a','#9a8a6a'][i%3]})}G.parts.push({k:'ring',x,y,vx:0,vy:0,life:.4,max:.4,r,col});for(let i=0;i<Math.min(30,r/4);i++){const a=Math.random()*6.28,s=Math.random()*r*2.4;G.parts.push({k:'fire',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.6-50,life:.55,max:.55,r:10+Math.random()*12})}for(let i=0;i<8;i++)G.parts.push({k:'smoke',x:x+(Math.random()-.5)*r,y,vx:(Math.random()-.5)*40,vy:-40-Math.random()*40,life:1.2,max:1.2,r:16+Math.random()*14})}
function bolt(pts){G.parts.push({k:'bolt',pts,x:0,y:0,vx:0,vy:0,life:.18,max:.18})}
function tracer(x1,y1,x2,y2){G.parts.push({k:'tracer',x:x1,y:y1,x2,y2,vx:0,vy:0,life:.15,max:.15})}
function flameCone(x1,y1,x2,y2){for(let i=0;i<24;i++){const k=Math.random();G.parts.push({k:'fire',x:lerp(x1,x2,k),y:lerp(y1,y2-30,k)+(Math.random()-.5)*40*k,vx:(Math.random()-.5)*40,vy:-30,life:.5,max:.5,r:8+k*16})}}
function coin(x,y){G.parts.push({k:'coin',x,y,vx:(Math.random()-.5)*300,vy:-200-Math.random()*150,tx:60,ty:30,life:2,max:2,r:9})}
let flashT=0,flashCol='#fff';function flash(c){flashT=.35;flashCol=c}
