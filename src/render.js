
/* ================= renderer v2 ================= */
const cv=$('#cv'),cx=cv.getContext('2d');let SCALE=1,OX=0,OY=0,DPR=1,BGC=null,BG_KEY='';
const clouds=[];for(let i=0;i<8;i++)clouds.push({x:Math.random()*GW,y:50+Math.random()*230,s:.5+Math.random()*.9,v:6+Math.random()*14});
const grass=[];for(let i=0;i<120;i++)grass.push({x:Math.random()*GW,y:852+Math.random()*44,h:10+Math.random()*18,p:Math.random()*6});
const birds=[];for(let i=0;i<5;i++)birds.push({x:Math.random()*GW,y:120+Math.random()*200,v:40+Math.random()*30,p:Math.random()*6});
const amb=[];for(let i=0;i<60;i++)amb.push({x:Math.random()*GW,y:Math.random()*GH,p:Math.random()*6,s:Math.random()});
function resize(){DPR=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*DPR;cv.height=innerHeight*DPR;cv.style.width=innerWidth+'px';cv.style.height=innerHeight+'px';
  SCALE=Math.min(innerWidth/GW,innerHeight/GH);OX=(innerWidth-GW*SCALE)/2;OY=(innerHeight-GH*SCALE)/2;CASTLE_CACHE=null;makeBG(true)}
addEventListener('resize',resize);
function villSum(){return Object.values(P.village).reduce((a,b)=>a+b,0)}
function makeBG(force){const bi=G?G.biome:0,vs=villSum();const key=bi+'|'+Math.min(8,2+Math.floor(vs/2))+'|'+(vs>=6)+'|'+SCALE+'|'+DPR;if(!force&&key===BG_KEY&&BGC)return;BG_KEY=key;
  BGC=document.createElement('canvas');BGC.width=Math.round(GW*SCALE*DPR);BGC.height=Math.round(GH*SCALE*DPR);drawBackground(BGC,BIOMES[bi],7+bi,vs)}
function toGame(px,py){return[(px-OX)/SCALE,(py-OY)/SCALE]}
function drawCloud(g,x,y,s,dark){g.save();g.translate(x,y);g.scale(s,s);const C=[[0,0,34],[36,-16,42],[80,-2,32],[42,12,36],[110,8,22]];
  g.fillStyle='rgba(42,27,18,.18)';for(const [a,b,r] of C){g.beginPath();g.arc(a,b,r+3,0,7);g.fill()}
  for(const [a,b,r] of C){const gr=g.createLinearGradient(0,b-r,0,b+r);gr.addColorStop(0,dark?'#c8b8c8':'#ffffff');gr.addColorStop(1,dark?'#806878':'#d6e8f6');g.fillStyle=gr;g.beginPath();g.arc(a,b,r,0,7);g.fill()}g.restore()}
function render(now,dt){const g=cx;const b=BIOMES[G?G.biome:0];const T=now/1000;
  g.setTransform(DPR,0,0,DPR,0,0);g.direction='ltr';g.fillStyle=b.sky[0];g.fillRect(0,0,innerWidth,innerHeight);
  const sh=G?G.shake:0;const sx=(Math.random()-.5)*sh,sy=(Math.random()-.5)*sh;
  g.setTransform(DPR,0,0,DPR,(OX+sx)*DPR,(OY+sy)*DPR);if(BGC)g.drawImage(BGC,0,0,GW*SCALE,GH*SCALE);
  g.setTransform(DPR*SCALE,0,0,DPR*SCALE,(OX+sx)*DPR,(OY+sy)*DPR);
  g.save();g.beginPath();g.rect(0,0,GW,GH);g.clip();
  // sky life
  const darkSky=b.name==='volcano'||b.name==='night';
  for(const c of clouds){c.x+=c.v*dt;if(c.x>GW+150)c.x=-220;g.globalAlpha=darkSky?.55:1;drawCloud(g,c.x,c.y,c.s,darkSky);g.globalAlpha=1}
  if(!darkSky){g.strokeStyle='rgba(42,27,18,.7)';g.lineWidth=2;for(const bd of birds){bd.x+=bd.v*dt;if(bd.x>GW+40){bd.x=-40;bd.y=110+Math.random()*200}const f=Math.sin(T*8+bd.p)*5;g.beginPath();g.moveTo(bd.x-8,bd.y-f);g.quadraticCurveTo(bd.x-3,bd.y-2,bd.x,bd.y);g.quadraticCurveTo(bd.x+3,bd.y-2,bd.x+8,bd.y-f);g.stroke()}}
  // portal at enemy gate
  g.save();g.translate(1530,GROUND-75);glow(g,0,0,110,b.name==='night'?'rgba(120,80,255,.6)':'rgba(170,60,255,.55)',.7+Math.sin(T*2)*.15);g.globalCompositeOperation='lighter';for(let i=0;i<3;i++){g.rotate(T*(.8+i*.4));g.strokeStyle=`rgba(${200-i*40},${90+i*30},255,.5)`;g.lineWidth=4;g.beginPath();g.ellipse(0,0,30-i*7,46-i*10,0,0,4.5);g.stroke()}g.restore();
  if(!G){drawAmbient(g,b,T,dt);g.restore();return}
  // decals
  for(const d of G.decals){g.globalAlpha=Math.min(1,d.life/2)*.5;g.fillStyle='#1a120a';g.beginPath();g.ellipse(d.x,d.y,d.r,d.r*.28,0,0,7);g.fill()}g.globalAlpha=1;
  // towers / pads
  PADS.forEach((x,i)=>{const tw=P.towers[i];if(tw)drawTower(g,tw.type,tw.l,x,T,G.towerAnim&&G.towerAnim[i]||0);else if(G.mode==='main')drawPad(g,x,T)});
  if(G.towerAnim)G.towerAnim.forEach((v,i)=>G.towerAnim[i]=Math.max(0,v-dt));
  // castle
  const floors=castleFloors(P.castleL);drawCastle(g,P.castleL,G.hp/G.mhp,T,G.hitT);
  const hpR=G.hp/G.mhp;if(hpR<.5&&Math.random()<(1-hpR)*.5)G.parts.push({k:'smoke',x:150+Math.random()*170,y:GROUND-40-Math.random()*150*floors,vx:(Math.random()-.5)*20,vy:-50,life:1.6,max:1.6,r:14});
  if(hpR<.25&&Math.random()<.4)G.parts.push({k:'fire',x:150+Math.random()*170,y:GROUND-30-Math.random()*150*floors,vx:0,vy:-60,life:.6,max:.6,r:12});
  if(G.shield>0){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.22+.08*Math.sin(T*8);const gr=g.createRadialGradient(235,GROUND-75*floors,40,235,GROUND-75*floors,260);gr.addColorStop(0,'rgba(255,246,160,0)');gr.addColorStop(.8,'rgba(255,240,140,.7)');gr.addColorStop(1,'rgba(255,240,140,0)');g.fillStyle=gr;g.beginPath();g.ellipse(235,GROUND-75*floors-40,180,75*floors+140,0,0,7);g.fill();g.restore()}
  // heroes
  const sc=slotCount(P.castleL);
  for(let i=0;i<sc;i++){const [hx,hy]=heroPos(i);const id=P.slots[i];if(!id){if(G.mode==='main'){g.save();g.globalAlpha=.5+.2*Math.sin(T*3);g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(hx,hy-32,17,0,7);g.fill();g.strokeStyle='rgba(42,27,18,.5)';g.lineWidth=2;g.setLineDash([4,4]);g.stroke();g.setLineDash([]);g.fillStyle=OL;g.font='900 20px sans-serif';g.textAlign='center';g.fillText('+',hx,hy-25);g.restore()}continue}
    const h=heroDef(id);const a=G.heroAnim&&G.heroAnim[i]||0;
    const ready=(G.skillCd[id]||0)<=0&&G.mp>=h.sk.mp;if(ready)glow(g,hx,hy-40,60,RARITY[h.r],.35+.15*Math.sin(T*5+i));
    drawHumanoid(g,hx,hy,36,{skin:'#fde7c8',...h.spec},{t:T*2+i,dir:1,atk:a>0?Math.sin((1-a/.25)*Math.PI):0,noShadow:1,sq:a>0?-.05*Math.sin((1-a/.25)*Math.PI):0});
    if(G.mode!=='demo'){const lv=P.heroes[id]||1;g.font='900 12px sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle=OL;g.strokeText(lv,hx-20,hy-4);g.fillStyle='#ffe066';g.fillText(lv,hx-20,hy-4)}}
  // archers
  for(let i=0;i<Math.min(G.archT.length,20);i++){const [ax,ay]=archerPos(i);drawHumanoid(g,ax,ay,22,{skin:'#fde7c8',body:'#d6d6de',armor:'#b8c0cc',hat:'helm',hatCol:'#c3c8d0',weapon:'bow',blush:false},{t:T*2+i*.7,dir:1,atk:G.archT[i]>1.2?Math.min(1,(G.archT[i]-1.2)*5):0})}
  if(G.archT.length>20){g.font='900 22px sans-serif';g.fillStyle='#fff';g.strokeStyle=OL;g.lineWidth=4;g.textAlign='left';g.strokeText('×'+G.archT.length,170,GROUND+100);g.fillText('×'+G.archT.length,170,GROUND+100)}
  // corpses
  for(const c of G.corpses){const k=1-c.life/c.max;g.save();g.globalAlpha=Math.min(1,c.life*2);const an={t:c.t,dir:-1,rot:Math.min(1,k*3)*1.4,dead:1,noShadow:1};if(c.boss)BOSS_ART[c.type](g,c.x,c.y+k*10,c.sz,an);else if(c.fly){ENEMY_ART[c.type](g,c.x,c.y+k*k*300,c.sz,{...an,rot:0})}else ENEMY_ART[c.type](g,c.x,c.y,c.sz,an);g.restore()}
  // sorted units
  const list=[];for(const a of G.allies)list.push([a.y,0,a]);for(const e of G.enemies)list.push([e.fly?e.y+400:e.y,1,e]);list.sort((p,q)=>p[0]-q[0]);
  for(const [_,k,o] of list){if(k===0){const spec=o.kind==='knight'?{body:'#9aa8b6',armor:'#cfd6de',hat:'helm',hatCol:'#aab4c0',weapon:'sword',cape:'#3d6fc8'}:o.kind==='skel'?{skin:'#f1efe6',body:'#d9d4c4',legs:'#e6e2d6',weapon:'sword',eyes:'hollow',eyeGlow:'#6aff9a',blush:false,ribs:1}:{body:'#3d6fc8',hat:'helm',hatCol:'#aab4c0',weapon:'spear'};
      drawHumanoid(g,o.x,o.y,o.kind==='knight'?32:28,{skin:'#fde7c8',...spec},{t:o.t*3,walk:o.state==='walk',atk:o.state==='atk'?Math.max(0,Math.sin(o.atkT*8)):0,dir:1,flash:o.hitT});hpBar(g,o.x,o.y-75,34,o.hp/o.mhp,'#5fe0a0');continue}
    drawEnemy(g,o,T)}
  // projectiles
  for(const p of G.proj)drawProj(g,p,T);
  if(G.dragonFly){glow(g,G.dragonFly.x,420,200,'rgba(255,140,40,.6)',.8);BOSS_ART.dragon(g,G.dragonFly.x,440,34,{t:T*2,dir:1});}
  // particles
  for(const q of G.parts)drawPart(g,q);
  drawAmbient(g,b,T,dt);
  // numbers
  g.textAlign='center';for(const n of G.nums){const a=clamp(n.life*2,0,1);g.globalAlpha=a;const sz=n.big?(n.crit?36:28):19;const age=(n.max||.8)-n.life;const pop=1+Math.max(0,.15-age)*5;g.font=`900 ${Math.round(sz*pop)}px Vazirmatn,system-ui,sans-serif`;g.lineWidth=n.big?6:4.5;g.strokeStyle=OL;g.lineJoin='round';g.strokeText(n.v,n.x,n.y);g.fillStyle=n.col;g.fillText(n.v,n.x,n.y);if(n.crit){g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,120,80,.5)';g.fillText(n.v,n.x,n.y);g.restore()}}g.globalAlpha=1;
  // skill dim / flash / hit vignette
  if(G.dim>0){g.fillStyle=`rgba(10,5,20,${G.dim*.5})`;g.fillRect(0,0,GW,GH);G.dim=Math.max(0,G.dim-dt*1.1)}
  if(flashT>0){g.save();g.globalCompositeOperation='lighter';g.fillStyle=flashCol;g.globalAlpha=flashT*.6;g.fillRect(0,0,GW,GH);g.restore();flashT=Math.max(0,flashT-dt)}
  if(G.hitT>0){const vg=g.createRadialGradient(GW/2,GH/2,GH*.35,GW/2,GH/2,GH);vg.addColorStop(0,'rgba(255,0,0,0)');vg.addColorStop(1,`rgba(220,0,0,${G.hitT*1.2})`);g.fillStyle=vg;g.fillRect(0,0,GW,GH)}
  // foreground grass sway + vignette
  g.lineCap='round';for(const s of grass){const w=Math.sin(T*2+s.p)*5;g.strokeStyle=shadeC(b.grass,-.25+(s.p%1)*.2);g.lineWidth=3.5;g.beginPath();g.moveTo(s.x,s.y);g.quadraticCurveTo(s.x+w*.5,s.y-s.h*.6,s.x+w,s.y-s.h);g.stroke()}
  const vg2=g.createRadialGradient(GW/2,GH*.45,GH*.45,GW/2,GH*.45,GH*1.05);vg2.addColorStop(0,'rgba(0,0,0,0)');vg2.addColorStop(1,'rgba(20,10,0,.28)');g.fillStyle=vg2;g.fillRect(0,0,GW,GH);
  g.restore();
}
function drawAmbient(g,b,T,dt){const k=b.amb;g.save();if(k==='ember'||k==='firefly')g.globalCompositeOperation='lighter';
  for(const a of amb){if(k==='leaf'){a.x+=(30+a.s*30)*dt;a.y+=(20+a.s*20)*dt+Math.sin(T+a.p)*.6;if(a.y>GH||a.x>GW){a.x=Math.random()*GW-200;a.y=-20}if(a.s<.35){g.save();g.translate(a.x,a.y);g.rotate(T*2+a.p);blob(g,0,0,6,3,a.s<.17?'#8ac24a':'#e0b030',0);g.restore()}}
    else if(k==='snow'){a.x+=Math.sin(T+a.p)*15*dt;a.y+=(30+a.s*50)*dt;if(a.y>GH){a.y=-10;a.x=Math.random()*GW}g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(a.x,a.y,1.5+a.s*2.5,0,7);g.fill()}
    else if(k==='sand'){a.x+=(120+a.s*120)*dt;a.y+=Math.sin(T*2+a.p)*.4;if(a.x>GW){a.x=-10;a.y=300+Math.random()*560}g.fillStyle='rgba(255,230,170,.5)';g.fillRect(a.x,a.y,3+a.s*6,1.5)}
    else if(k==='ember'){a.y-=(30+a.s*60)*dt;a.x+=Math.sin(T+a.p)*20*dt;if(a.y<-10){a.y=GH;a.x=Math.random()*GW}g.fillStyle=`rgba(255,${120+a.s*100|0},40,${.5+.5*Math.sin(T*5+a.p)})`;g.beginPath();g.arc(a.x,a.y,1.5+a.s*2,0,7);g.fill()}
    else if(k==='firefly'){a.x+=Math.sin(T*.7+a.p)*25*dt;a.y+=Math.cos(T*.9+a.p)*20*dt;if(a.y<300)a.y=850;if(a.y>860)a.y=320;const al=.5+.5*Math.sin(T*3+a.p*5);glow(g,a.x,a.y,10,`rgba(200,255,120,${al})`,1);}}
  g.restore()}
function hpBar(g,x,y,w,r,col){g.fillStyle=OL;g.beginPath();g.roundRect?g.roundRect(x-w/2-2,y-2,w+4,9,4):g.rect(x-w/2-2,y-2,w+4,9);g.fill();g.fillStyle='#3a2020';g.fillRect(x-w/2,y,w,5);g.fillStyle=col;g.fillRect(x-w/2,y,w*clamp(r,0,1),5);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x-w/2,y,w*clamp(r,0,1),2)}
function drawEnemy(g,e,T){g.save();if(e.fade)g.globalAlpha=Math.max(0,1-e.fade/2);
  const an={t:e.t*3,walk:e.state==='walk'&&!e.frozenT&&!e.rootT,atk:e.state==='atk'?Math.max(0,Math.sin(e.atkT*Math.PI*1.8)):0,dir:e.flee?1:-1,hitT:e.hitT>.06?e.hitT:0,flash:e.hitT,phase:e.phaseOn,sq:e.hitT>0?.08:0};
  if(e.rival){glow(g,e.x,e.y-20,50,'rgba(190,90,255,.5)',.7)}
  if(e.boss){glow(g,e.x,e.y-60,160,'rgba(255,60,60,.35)',.5+.2*Math.sin(T*3))}
  if(e.boss)BOSS_ART[e.type](g,e.x,e.y,e.sz,an);else ENEMY_ART[e.type](g,e.x,e.y,e.sz,{...an,col:e.small?'#9be8ff':undefined});
  g.restore();
  if(e.frozenT>0){g.save();const h=e.fly?50:e.sz*2.1*(e.boss?2.5:1),w=e.sz*1.5*(e.boss?2:1);g.globalAlpha=.6;g.fillStyle=vgrad(g,e.y-h,e.y,'rgba(230,250,255,.9)','rgba(140,210,255,.8)');poly(g,[[e.x-w/2,e.y],[e.x-w/2-4,e.y-h*.7],[e.x-w/4,e.y-h],[e.x+w/3,e.y-h*.95],[e.x+w/2+4,e.y-h*.6],[e.x+w/2,e.y]],null,0);g.fill();g.globalAlpha=1;g.strokeStyle='#fff';g.lineWidth=2;g.stroke();g.restore()}
  if(e.rootT>0){for(let k=-1;k<=1;k++){limb(g,e.x+k*12,e.y+5,e.x+k*6+Math.sin(T*3+k)*3,e.y-35,'#5a9a3a',5)}}
  if(e.curseT>0||G.buffs.hex>0){g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(190,100,255,.9)';g.font='18px sans-serif';g.textAlign='center';g.fillText('☠',e.x,e.y-(e.fly?40:e.sz*2.3)-Math.sin(T*4)*3);g.restore()}
  if(e.slowT>0&&!e.frozenT){g.fillStyle='rgba(150,220,255,.45)';g.beginPath();g.ellipse(e.x,e.y,24,7,0,0,7);g.fill()}
  if(e.dotT>0&&Math.random()<.25)G.parts.push({k:e.curseT>0?'purple':'fire',x:e.x+(Math.random()-.5)*20,y:e.y-(e.fly?0:e.sz*1.2),vx:0,vy:-50,life:.4,max:.4,r:6});
  if(!e.boss&&e.hp<e.mhp&&!e.infinite)hpBar(g,e.x,e.y-(e.fly?45:e.sz*2.15),36,e.hp/e.mhp,'#ff5d6c')}
function drawProj(g,p,T){
  if(p.trail&&p.trail.length>1){g.save();if(p.kind!=='arrow'&&p.kind!=='earrow')g.globalCompositeOperation='lighter';const col={arrow:'rgba(255,255,255,.28)',earrow:'rgba(80,40,20,.3)',tapbolt:'rgba(255,230,100,.8)',fire:'rgba(255,140,40,.7)',meteor:'rgba(255,120,30,.8)',ice:'rgba(160,230,255,.7)',holy:'rgba(255,240,160,.8)',curse:'rgba(180,90,255,.7)',mana:'rgba(100,200,255,.7)',skull:'rgba(100,255,150,.6)'}[p.kind]||'rgba(255,255,255,.4)';
    g.strokeStyle=col;g.lineCap='round';for(let i=1;i<p.trail.length;i++){g.lineWidth=(p.kind==='meteor'?22:p.kind==='fire'?10:4)*i/p.trail.length;g.beginPath();g.moveTo(p.trail[i-1][0],p.trail[i-1][1]);g.lineTo(p.trail[i][0],p.trail[i][1]);g.stroke()}g.restore()}
  g.save();if(p.line){g.translate(p.x,p.y);if(p.kind==='star'){g.rotate(T*20);poly(g,[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4,r=i%2?5:15;return[Math.cos(a)*r,Math.sin(a)*r]}),'#e8eef4',2)}else{g.rotate(Math.atan2(p.vy||0,p.vx));poly(g,[[-44,-3],[22,-3],[36,0],[22,3],[-44,3]],'#8b5a2b',2);poly(g,[[22,-7],[42,0],[22,7]],'#dfe6ee',2);g.globalAlpha=.4;g.fillStyle='#fff';g.fillRect(-90,-1,46,2)}g.restore();return}
  g.translate(p.x,p.y);
  switch(p.kind){
    case'arrow':case'earrow':g.rotate(p.rot);g.strokeStyle=OL;g.lineWidth=4;g.beginPath();g.moveTo(-17,0);g.lineTo(12,0);g.stroke();g.strokeStyle=p.kind==='earrow'?'#6b3a2a':'#d4a868';g.lineWidth=2;g.stroke();poly(g,[[12,-4.5],[20,0],[12,4.5]],'#e8eef4',1.5);poly(g,[[-17,0],[-23,-5],[-14,0],[-23,5]],p.kind==='earrow'?'#3a2a1a':'#e8453c',1);break;
    case'tapbolt':g.rotate(p.rot);glow(g,0,0,30,'rgba(255,230,100,.8)',1);poly(g,[[-20,-3.5],[14,-3.5],[24,0],[14,3.5],[-20,3.5]],'#fff3a0',2);break;
    case'fire':case'meteor':{const r=p.kind==='meteor'?36:13;glow(g,0,0,r*3.2,'rgba(255,130,40,.8)',1);blob(g,0,0,r,r,'#ff7a2a',2.5);blob(g,-r*.2,-r*.2,r*.6,r*.6,'#ffd06a');blob(g,-r*.3,-r*.3,r*.25,r*.25,'#fff8d0');if(p.kind==='meteor'){g.strokeStyle=OL;g.lineWidth=2;g.beginPath();g.arc(r*.3,r*.2,r*.25,0,7);g.stroke()}break}
    case'ice':g.rotate(p.rot);glow(g,0,0,28,'rgba(160,230,255,.8)',1);poly(g,[[-13,-6],[16,0],[-13,6],[-7,0]],vgrad(g,-6,6,'#ffffff','#8fdcff'),2);break;
    case'holy':glow(g,0,0,36,'rgba(255,240,160,.9)',1);blob(g,0,0,9,9,'#fffbe0',2);break;
    case'bomb':case'shell':g.rotate(T*6);blob(g,0,0,p.big?23:13,p.big?23:13,vgrad(g,-13,13,'#4a4a58','#1d1d28'),2.5);g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(-4,-5,4,0,7);g.fill();glow(g,9,-11,14,'rgba(255,200,60,.9)',1);break;
    case'rock':g.rotate(T*5);poly(g,[[-14,-4],[-6,-13],[8,-11],[14,0],[6,11],[-10,9]],vgrad(g,-13,11,'#a8adb6','#6a6f78'),2.5);break;
    case'note':g.fillStyle='#ff9bf0';g.strokeStyle=OL;g.lineWidth=3;g.font='900 28px sans-serif';g.textAlign='center';g.strokeText('♪',0,8);g.fillText('♪',0,8);glow(g,0,0,26,'rgba(255,150,240,.6)',1);break;
    case'coinP':glow(g,0,0,22,'rgba(255,210,80,.7)',1);blob(g,0,0,9,9,vgrad(g,-9,9,'#fff09a','#e0a020'),2);break;
    case'curse':glow(g,0,0,32,'rgba(180,90,255,.8)',1);blob(g,0,0,10,10,'#8a3aff',2);break;
    case'mana':glow(g,0,0,30,'rgba(100,200,255,.8)',1);blob(g,0,0,9,9,'#9fe8ff',2);break;
    case'leafP':g.rotate(T*10);blob(g,0,0,11,5,'#7cc95a',2);break;
    case'skull':glow(g,0,0,28,'rgba(100,255,150,.6)',1);blob(g,0,0,11,10,'#e6f5e6',2);g.fillStyle='#1a1a1a';g.beginPath();g.arc(-4,-1,2.6,0,7);g.arc(4,-1,2.6,0,7);g.fill();break;
  }g.restore()}
function drawPart(g,q){const a=clamp(q.life/q.max,0,1);g.globalAlpha=a;const add=q.k==='fire'||q.k==='spark'||q.k==='bolt'||q.k==='purple'||q.k==='green'||q.k==='blue'||q.k==='flash'||q.k==='ring';if(add)g.globalCompositeOperation='lighter';
  switch(q.k){
    case'puff':blob(g,q.x,q.y,q.r*(1.6-a*.6),q.r*(1.6-a*.6),q.col||'#ddd',0);break;
    case'smoke':g.fillStyle=`rgba(70,65,60,${.45*a})`;g.globalAlpha=1;g.beginPath();g.arc(q.x,q.y,q.r*(2.2-a),0,7);g.fill();break;
    case'fire':{const c=a>.65?'#fff4a0':a>.35?'#ffa51f':'#ff4a1a';g.fillStyle=c;g.beginPath();g.arc(q.x,q.y,q.r*(.4+a*.8),0,7);g.fill();break}
    case'flash':{const r=q.r*(1.4-a*.6);const gr=g.createRadialGradient(q.x,q.y,0,q.x,q.y,r);gr.addColorStop(0,'rgba(255,255,240,1)');gr.addColorStop(.4,'rgba(255,200,100,.8)');gr.addColorStop(1,'rgba(255,100,30,0)');g.fillStyle=gr;g.fillRect(q.x-r,q.y-r,r*2,r*2);break}
    case'debris':g.save();g.translate(q.x,q.y);g.rotate(q.life*12);poly(g,[[-q.r,-q.r*.6],[q.r*.4,-q.r],[q.r,q.r*.3],[-q.r*.3,q.r]],q.col||'#7a6a5a',1.5);g.restore();break;
    case'purple':g.fillStyle='#b45aff';g.beginPath();g.arc(q.x,q.y,q.r*a+1,0,7);g.fill();break;
    case'green':g.fillStyle='#6aff9a';g.beginPath();g.arc(q.x,q.y,q.r*a+1,0,7);g.fill();break;
    case'blue':g.fillStyle='#7fe0ff';g.beginPath();g.arc(q.x,q.y,q.r*a+1,0,7);g.fill();break;
    case'ice':g.save();g.translate(q.x,q.y);g.rotate(q.life*10);poly(g,[[0,-5],[3,0],[0,5],[-3,0]],'#e6fbff',1);g.restore();break;
    case'star':g.save();g.translate(q.x,q.y);g.rotate(q.life*10);poly(g,[0,1,2,3,4,5,6,7,8,9].map(i=>{const an=i*Math.PI/5,r=i%2?q.r*.45:q.r;return[Math.cos(an)*r,Math.sin(an)*r]}),'#ffe066',1.5);g.restore();break;
    case'spark':g.fillStyle=q.col||'#fff';g.beginPath();g.arc(q.x,q.y,q.r*(.5+a*.5),0,7);g.fill();break;
    case'hit':g.save();g.translate(q.x,q.y);g.strokeStyle='#fff';g.lineWidth=3*a;for(let i=0;i<4;i++){const an=i*Math.PI/2+q.r;g.beginPath();g.moveTo(Math.cos(an)*4,Math.sin(an)*4);g.lineTo(Math.cos(an)*(8+(1-a)*14),Math.sin(an)*(8+(1-a)*14));g.stroke()}g.restore();break;
    case'ring':g.strokeStyle=q.col;g.lineWidth=10*a;g.beginPath();g.ellipse(q.x,q.y,q.r*(1.3-a*.7),q.r*(1.3-a*.7)*.45,0,0,7);g.stroke();break;
    case'bolt':{g.strokeStyle='#e8fbff';g.shadowColor='#6ff4ff';g.shadowBlur=20;g.lineWidth=6;const seg=[];q.pts.forEach((p,i)=>{if(!i){seg.push(p);return}const pr=q.pts[i-1];for(let k=1;k<=5;k++){const tt=k/5;seg.push([lerp(pr[0],p[0],tt)+(k<5?(Math.random()-.5)*30:0),lerp(pr[1],p[1],tt)+(k<5?(Math.random()-.5)*30:0)])}});
      g.beginPath();seg.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();g.lineWidth=2;g.strokeStyle='#fff';g.stroke();for(let i=2;i<seg.length;i+=3){g.lineWidth=2;g.beginPath();g.moveTo(seg[i][0],seg[i][1]);g.lineTo(seg[i][0]+(Math.random()-.5)*50,seg[i][1]+Math.random()*40);g.stroke()}g.shadowBlur=0;break}
    case'tracer':g.strokeStyle='#fff8c0';g.lineWidth=4*a;g.beginPath();g.moveTo(q.x,q.y);g.lineTo(q.x2,q.y2);g.stroke();break;
    case'coin':g.globalAlpha=1;blob(g,q.x,q.y,q.r,q.r*(.5+.5*Math.abs(Math.sin(q.life*12))),vgrad(g,q.y-q.r,q.y+q.r,'#fff09a','#e0a020'),2);break;
  }g.globalAlpha=1;g.globalCompositeOperation='source-over'}
