
/* ================= cartoon art v2 (procedural, outlined, shaded) ================= */
const OL='#2a1b12';
const GW=1600,GH=900,GROUND=735;
function olStroke(g,w){g.lineJoin='round';g.lineCap='round';g.strokeStyle=OL;g.lineWidth=w;g.stroke()}
function blob(g,x,y,rx,ry,fill,w,rot){g.beginPath();g.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),rot||0,0,Math.PI*2);g.fillStyle=fill;g.fill();if(w)olStroke(g,w)}
function poly(g,pts,fill,w){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(w)olStroke(g,w)}
function limb(g,x1,y1,x2,y2,col,w){g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.lineCap='round';g.strokeStyle=OL;g.lineWidth=w+3.2;g.stroke();g.strokeStyle=col;g.lineWidth=w;g.stroke()}
function shadeC(hex,f){if(hex[0]!=='#')return hex;const n=parseInt(hex.slice(1),16);let r=n>>16,gg=n>>8&255,b=n&255;if(f<0){r*=1+f;gg*=1+f;b*=1+f}else{r+=(255-r)*f;gg+=(255-gg)*f;b+=(255-b)*f}return`rgb(${r|0},${gg|0},${b|0})`}
function vgrad(g,y0,y1,c0,c1){const gr=g.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,c0);gr.addColorStop(1,c1);return gr}
function hgrad(g,x0,x1,c0,c1){const gr=g.createLinearGradient(x0,0,x1,0);gr.addColorStop(0,c0);gr.addColorStop(1,c1);return gr}
function glow(g,x,y,r,col,a){g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=a==null?1:a;g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);g.restore()}
function rngA(seed){let a=seed>>>0||1;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

/* ---------- humanoid ---------- */
function drawHumanoid(g,x,y,s,sp,an){
  an=an||{};const t=an.t||0,dir=an.dir||1,atk=an.atk||0,walk=an.walk?1:0;const lw=Math.max(1.6,s*.085);const skin=sp.skin||'#fde7c8';
  g.save();g.translate(x,y);if(an.rot)g.rotate(an.rot*dir*-1);g.scale(dir,1);if(an.sq){g.scale(1+an.sq,1-an.sq)}
  if(an.flash>0&&'filter' in g)g.filter='brightness(2.4) saturate(.4)';
  if(!an.noShadow){g.fillStyle='rgba(20,10,0,.22)';g.beginPath();g.ellipse(0,0,s*.6,s*.15,0,0,7);g.fill()}
  const bob=walk?Math.abs(Math.sin(t*2))*s*.07:Math.sin(t*1.3)*s*.025;g.translate(0,-bob);
  const sw=walk?Math.sin(t*2)*.6:0;
  if(sp.cape){g.beginPath();g.moveTo(-s*.2,-s*1.14);g.quadraticCurveTo(-s*.62,-s*.6+sw*s*.1,-s*.48-sw*s*.12,-s*.28);g.lineTo(s*.06,-s*.42);g.closePath();g.fillStyle=hgrad(g,-s*.6,0,shadeC(sp.cape,-.3),sp.cape);g.fill();olStroke(g,lw)}
  // legs + boots
  const lc=sp.legs||'#4a3b30';const l1=[-s*.12+sw*s*.3,-s*.02],l2=[s*.12-sw*s*.3,-s*.02];
  limb(g,-s*.1,-s*.45,l1[0],l1[1]-s*.04,shadeC(lc,-.15),s*.14);limb(g,s*.1,-s*.45,l2[0],l2[1]-s*.04,lc,s*.14);
  const boot=sp.boot||'#3b2a20';blob(g,l1[0]+s*.03,l1[1],s*.13,s*.07,boot,lw*.7);blob(g,l2[0]+s*.05,l2[1],s*.13,s*.07,shadeC(boot,.1),lw*.7);
  // back arm
  const ab=-.3-atk*.6;limb(g,-s*.13,-s*1.0,-s*.13+Math.sin(ab)*s*.36-sw*s*.14,-s*1.0+Math.cos(ab)*s*.38,shadeC(skin,-.12),s*.11);
  // torso
  g.beginPath();g.moveTo(-s*.24,-s*1.17);g.lineTo(s*.24,-s*1.17);g.quadraticCurveTo(s*.32,-s*.8,s*.36,-s*.42);g.lineTo(-s*.36,-s*.42);g.quadraticCurveTo(-s*.32,-s*.8,-s*.24,-s*1.17);g.closePath();
  g.fillStyle=hgrad(g,-s*.36,s*.36,shadeC(sp.body,-.28),shadeC(sp.body,.12));g.fill();olStroke(g,lw);
  if(sp.body2){g.save();g.clip();g.fillStyle=sp.body2;g.fillRect(-s*.07,-s*1.2,s*.14,s*.8);g.restore()}
  if(sp.armor){poly(g,[[-s*.27,-s*1.15],[s*.27,-s*1.15],[s*.23,-s*.74],[-s*.23,-s*.74]],hgrad(g,-s*.27,s*.27,shadeC(sp.armor,-.25),shadeC(sp.armor,.25)),lw*.8);g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(s*.1,-s*1.02,s*.06,s*.1,0,0,7);g.fill()}
  g.fillStyle=sp.belt||'#6b4a2b';g.fillRect(-s*.33,-s*.63,s*.66,s*.09);g.strokeStyle=OL;g.lineWidth=lw*.6;g.strokeRect(-s*.33,-s*.63,s*.66,s*.09);g.fillStyle='#e6c25a';g.fillRect(-s*.05,-s*.635,s*.1,s*.095);
  if(sp.ribs){g.strokeStyle='#8a8576';g.lineWidth=lw*.6;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-s*.18,-s*1.05+i*s*.12);g.quadraticCurveTo(0,-s*.98+i*s*.12,s*.18,-s*1.05+i*s*.12);g.stroke()}}
  // head
  const hx=s*.02,hy=-s*1.52,hr=s*.42;
  if(sp.ears){for(const k of[-1]){poly(g,[[hx+k*hr*.75,hy-s*.05],[hx+k*hr*1.45,hy-s*.32],[hx+k*hr*.85,hy+s*.12]],skin,lw*.8)}}
  g.beginPath();g.ellipse(hx,hy,hr,hr*.95,0,0,7);g.fillStyle=skin;g.fill();
  g.save();g.clip();g.fillStyle='rgba(120,60,20,.16)';g.beginPath();g.ellipse(hx-hr*.55,hy+hr*.2,hr*.8,hr*.95,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(hx+hr*.25,hy-hr*.5,hr*.32,hr*.18,-.4,0,7);g.fill();g.restore();
  g.beginPath();g.ellipse(hx,hy,hr,hr*.95,0,0,7);olStroke(g,lw);
  if(sp.ears){poly(g,[[hx+hr*.72,hy-s*.02],[hx+hr*1.4,hy-s*.3],[hx+hr*.88,hy+s*.12]],skin,lw*.8);g.fillStyle='rgba(255,140,140,.5)';g.beginPath();g.moveTo(hx+hr*.85,hy);g.lineTo(hx+hr*1.25,hy-s*.22);g.lineTo(hx+hr*.92,hy+s*.06);g.fill()}
  // face
  const ey=hy-s*.02,e1=hx+s*.1,e2=hx+s*.29;
  if(sp.eyes==='hollow'){blob(g,e1,ey,s*.09,s*.11,'#1a1a1a');blob(g,e2,ey,s*.08,s*.1,'#1a1a1a');g.save();g.globalCompositeOperation='lighter';g.fillStyle=sp.eyeGlow||'#ff4444';g.beginPath();g.arc(e1,ey,s*.035,0,7);g.arc(e2,ey,s*.035,0,7);g.fill();g.restore();
    if(sp.teeth){g.strokeStyle=OL;g.lineWidth=lw*.5;for(let i=0;i<4;i++){g.beginPath();g.moveTo(hx+s*.05+i*s*.07,hy+s*.18);g.lineTo(hx+s*.05+i*s*.07,hy+s*.26);g.stroke()}}}
  else if(an.hitT>0||an.dead){g.lineWidth=lw*.8;g.strokeStyle=OL;for(const ex of[e1,e2]){g.beginPath();g.moveTo(ex-s*.05,ey-s*.05);g.lineTo(ex+s*.05,ey+s*.05);g.moveTo(ex+s*.05,ey-s*.05);g.lineTo(ex-s*.05,ey+s*.05);g.stroke()}}
  else{const bl=(Math.sin(t*.7+x*.13)>.985)?.15:1;
    for(const [ex,er] of[[e1,s*.075],[e2,s*.07]]){g.beginPath();g.ellipse(ex,ey,er,er*1.15*bl,0,0,7);g.fillStyle='#fff';g.fill();g.strokeStyle=OL;g.lineWidth=lw*.5;g.stroke();if(bl>.5){g.fillStyle=sp.eyeCol||'#2a1b12';g.beginPath();g.arc(ex+er*.3,ey+er*.1,er*.6,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(ex+er*.45,ey-er*.25,er*.22,0,7);g.fill()}}
    if(sp.eyes==='angry'){g.lineWidth=lw*.8;g.strokeStyle=OL;g.beginPath();g.moveTo(e1-s*.08,ey-s*.14);g.lineTo(e1+s*.07,ey-s*.07);g.moveTo(e2+s*.08,ey-s*.14);g.lineTo(e2-s*.06,ey-s*.07);g.stroke();
      g.beginPath();g.moveTo(hx+s*.1,hy+s*.22);g.quadraticCurveTo(hx+s*.2,hy+s*.16,hx+s*.32,hy+s*.22);g.stroke();if(sp.tusks){poly(g,[[hx+s*.12,hy+s*.22],[hx+s*.15,hy+s*.1],[hx+s*.18,hy+s*.22]],'#fff8e0',lw*.4);poly(g,[[hx+s*.26,hy+s*.22],[hx+s*.29,hy+s*.1],[hx+s*.32,hy+s*.22]],'#fff8e0',lw*.4)}}
    else{g.strokeStyle=OL;g.lineWidth=lw*.6;g.beginPath();g.arc(hx+s*.21,hy+s*.13,s*.07,.2,Math.PI-.2);g.stroke()}
    if(sp.blush!==false){g.fillStyle='rgba(255,110,110,.35)';g.beginPath();g.ellipse(hx+s*.36,ey+s*.13,s*.06,s*.04,0,0,7);g.ellipse(hx+s*.02,ey+s*.13,s*.05,s*.035,0,0,7);g.fill()}}
  if(sp.beard){g.beginPath();g.moveTo(hx-s*.1,hy+s*.1);g.quadraticCurveTo(hx+s*.18,hy+s*.68,hx+s*.42,hy+s*.1);g.quadraticCurveTo(hx+s*.2,hy+s*.3,hx-s*.1,hy+s*.1);g.fillStyle=vgrad(g,hy,hy+s*.6,sp.beard,shadeC(sp.beard,-.25));g.fill();olStroke(g,lw*.8)}
  if(sp.hair){g.beginPath();g.ellipse(hx-s*.1,hy-s*.12,s*.37,s*.31,-.3,Math.PI*.9,Math.PI*2.05);g.fillStyle=vgrad(g,hy-s*.45,hy+s*.1,shadeC(sp.hair,.15),shadeC(sp.hair,-.2));g.fill();olStroke(g,lw*.8);
    if(sp.longHair){g.beginPath();g.moveTo(hx-s*.4,hy-s*.05);g.quadraticCurveTo(hx-s*.58,hy+s*.45,hx-s*.25,hy+s*.55);g.lineTo(hx-s*.15,hy+s*.1);g.closePath();g.fillStyle=shadeC(sp.hair,-.1);g.fill();olStroke(g,lw*.8)}}
  drawHat(g,sp.hat,sp.hatCol||'#7b4bd6',hx,hy,s,lw,t);
  // front arm + weapon
  const af=-1.1+atk*1.6+(walk?sw*.4:Math.sin(t)*.05);const ax=s*.16,ay=-s*1.0;
  const handX=ax+Math.sin(af+1.57)*s*.38,handY=ay-Math.cos(af+1.57)*s*.38;
  drawWeapon(g,sp.weapon,handX,handY,s,lw,sp,atk,t,true);
  limb(g,ax,ay,handX,handY,skin,s*.11);blob(g,handX,handY,s*.08,s*.08,skin,lw*.6);
  drawWeapon(g,sp.weapon,handX,handY,s,lw,sp,atk,t,false);
  g.restore();
}
function drawHat(g,h,c,hx,hy,s,lw,t){if(!h||h==='none')return;const dk=shadeC(c,-.25),lt=shadeC(c,.2);
  switch(h){
    case'wizard':{poly(g,[[hx-s*.5,hy-s*.22],[hx+s*.55,hy-s*.22],[hx+s*.18,hy-s*.5],[hx-s*.05,hy-s*1.28+Math.sin(t)*s*.04],[hx-s*.12,hy-s*.5]],hgrad(g,hx-s*.5,hx+s*.5,dk,lt),lw);g.fillStyle='#ffd54a';for(const [a,b,r] of[[.05,.62,.065],[-.1,.85,.04],[.12,.4,.035]]){g.beginPath();g.arc(hx+s*a,hy-s*b,s*r,0,7);g.fill()}blob(g,hx,hy-s*.25,s*.58,s*.11,dk,lw);g.fillStyle=lt;g.fillRect(hx-s*.45,hy-s*.3,s*.9,s*.05);break}
    case'hood':{g.beginPath();g.arc(hx,hy,s*.5,Math.PI*.95,Math.PI*2.25);g.lineTo(hx+s*.5,hy+s*.25);g.quadraticCurveTo(hx+s*.32,hy-s*.25,hx-s*.05,hy-s*.3);g.quadraticCurveTo(hx-s*.3,hy-s*.05,hx-s*.42,hy+s*.35);g.closePath();g.fillStyle=hgrad(g,hx-s*.5,hx+s*.5,dk,lt);g.fill();olStroke(g,lw);break}
    case'helm':{g.beginPath();g.arc(hx,hy-s*.05,s*.47,Math.PI,0);g.lineTo(hx+s*.47,hy+s*.08);g.lineTo(hx+s*.05,hy+s*.08);g.lineTo(hx+s*.05,hy-s*.12);g.lineTo(hx-s*.47,hy-s*.12);g.closePath();g.fillStyle=hgrad(g,hx-s*.47,hx+s*.47,dk,lt);g.fill();olStroke(g,lw);g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(hx+s*.15,hy-s*.32,s*.12,s*.05,-.4,0,7);g.fill();
      g.strokeStyle=OL;g.lineWidth=lw*.5;g.beginPath();g.moveTo(hx,hy-s*.52);g.lineTo(hx,hy-s*.12);g.stroke();poly(g,[[hx-s*.05,hy-s*.5],[hx+s*.05,hy-s*.5],[hx+s*.02,hy-s*.88],[hx-s*.28,hy-s*.98]],vgrad(g,hy-s,hy-s*.5,'#ff6a5a','#b8302a'),lw*.8);break}
    case'crown':{poly(g,[[hx-s*.34,hy-s*.28],[hx-s*.38,hy-s*.64],[hx-s*.17,hy-s*.45],[hx,hy-s*.74],[hx+s*.17,hy-s*.45],[hx+s*.38,hy-s*.64],[hx+s*.34,hy-s*.28]],vgrad(g,hy-s*.74,hy-s*.28,'#fff09a','#e0a020'),lw);g.fillStyle='#e0303a';g.beginPath();g.arc(hx,hy-s*.4,s*.055,0,7);g.fill();g.fillStyle='#3a8ae0';g.beginPath();g.arc(hx-s*.2,hy-s*.36,s*.04,0,7);g.arc(hx+s*.2,hy-s*.36,s*.04,0,7);g.fill();break}
    case'band':{g.fillStyle=c;g.fillRect(hx-s*.43,hy-s*.23,s*.86,s*.12);g.strokeStyle=OL;g.lineWidth=lw*.7;g.strokeRect(hx-s*.43,hy-s*.23,s*.86,s*.12);limb(g,hx-s*.43,hy-s*.17,hx-s*.72,hy-s*.06+Math.sin(t*3)*s*.07,c,s*.07);limb(g,hx-s*.43,hy-s*.17,hx-s*.66,hy+s*.06+Math.sin(t*3+1)*s*.07,c,s*.06);break}
    case'horn':{g.beginPath();g.arc(hx,hy-s*.05,s*.46,Math.PI,0);g.closePath();g.fillStyle=hgrad(g,hx-s*.46,hx+s*.46,dk,lt);g.fill();olStroke(g,lw);for(const k of[-1,1]){g.beginPath();g.moveTo(hx+k*s*.35,hy-s*.25);g.quadraticCurveTo(hx+k*s*.82,hy-s*.4,hx+k*s*.64,hy-s*.88);g.quadraticCurveTo(hx+k*s*.56,hy-s*.45,hx+k*s*.2,hy-s*.4);g.closePath();g.fillStyle=vgrad(g,hy-s*.9,hy-s*.25,'#fffbe8','#d8c8a0');g.fill();olStroke(g,lw*.8)}break}
    case'cap':{g.beginPath();g.arc(hx,hy-s*.12,s*.43,Math.PI,0);g.closePath();g.fillStyle=hgrad(g,hx-s*.43,hx+s*.43,dk,lt);g.fill();olStroke(g,lw);poly(g,[[hx+s*.2,hy-s*.15],[hx+s*.72,hy-s*.12],[hx+s*.4,hy-s*.04]],dk,lw*.8);g.fillStyle='#fff';g.beginPath();g.arc(hx-s*.05,hy-s*.52,s*.08,0,7);g.fill();olStroke(g,lw*.5);break}
    case'feather':{g.beginPath();g.ellipse(hx,hy-s*.3,s*.47,s*.19,0,Math.PI,0);g.closePath();g.fillStyle=hgrad(g,hx-s*.47,hx+s*.47,dk,lt);g.fill();olStroke(g,lw);g.beginPath();g.moveTo(hx-s*.2,hy-s*.4);g.quadraticCurveTo(hx-s*.68,hy-s*.98,hx-s*.52,hy-s*1.1+Math.sin(t*2)*s*.03);g.quadraticCurveTo(hx-s*.3,hy-s*.72,hx-s*.05,hy-s*.42);g.fillStyle=vgrad(g,hy-s*1.1,hy-s*.4,'#ff7a5a','#c8302a');g.fill();olStroke(g,lw*.7);break}
    case'turban':{blob(g,hx,hy-s*.3,s*.47,s*.29,hgrad(g,hx-s*.47,hx+s*.47,dk,lt),lw);g.strokeStyle='rgba(42,27,18,.5)';g.lineWidth=lw*.5;g.beginPath();g.ellipse(hx,hy-s*.3,s*.3,s*.14,0,0,7);g.stroke();blob(g,hx+s*.1,hy-s*.34,s*.075,s*.075,'#ffd54a',lw*.5);g.fillStyle='#e0303a';g.beginPath();g.arc(hx+s*.1,hy-s*.34,s*.03,0,7);g.fill();break}
    case'halo':{g.save();g.globalCompositeOperation='lighter';g.strokeStyle='#ffe066';g.lineWidth=s*.08;g.shadowColor='#ffe066';g.shadowBlur=12;g.beginPath();g.ellipse(hx,hy-s*.64,s*.3,s*.08,0,0,7);g.stroke();g.restore();break}
    case'leaf':{for(let i=0;i<6;i++){const a=Math.PI*.95+i*.66;blob(g,hx+Math.cos(a)*s*.42,hy-s*.05+Math.sin(a)*s*.4,s*.17,s*.08,i%2?'#4caf50':'#7cc95a',lw*.6,a)}g.fillStyle='#ff7ab0';g.beginPath();g.arc(hx-s*.1,hy-s*.45,s*.06,0,7);g.fill();break}
  }}
function drawWeapon(g,w,x,y,s,lw,sp,atk,t,back){if(!w||w==='none')return;
  if(back){if(w==='bow'){g.beginPath();g.arc(x+s*.05,y,s*.5,-1.25,1.25);olStroke(g,lw*1.9);g.strokeStyle=hgrad(g,x,x+s*.5,'#7a4a1c','#c88a4a');g.lineWidth=lw*1.1;g.stroke();g.strokeStyle='#f4f4f4';g.lineWidth=lw*.4;const pull=s*.18*atk;g.beginPath();g.moveTo(x+s*.05+Math.cos(-1.25)*s*.5,y+Math.sin(-1.25)*s*.5);g.lineTo(x-pull,y);g.lineTo(x+s*.05+Math.cos(1.25)*s*.5,y+Math.sin(1.25)*s*.5);g.stroke();
      if(atk>.2){g.strokeStyle='#c9a060';g.lineWidth=lw*.6;g.beginPath();g.moveTo(x-pull,y);g.lineTo(x+s*.5,y);g.stroke()}}return}
  switch(w){
    case'staff':{limb(g,x,y+s*.6,x+s*.08,y-s*.65,'#8b5a2b',s*.075);const oc=sp.orb||'#5ad1ff';glow(g,x+s*.09,y-s*.76,s*.5,oc,.55+Math.sin(t*3)*.15);blob(g,x+s*.09,y-s*.76,s*.16,s*.16,oc,lw*.8);g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(x+s*.04,y-s*.81,s*.05,0,7);g.fill();g.strokeStyle='#e6c25a';g.lineWidth=lw*.7;g.beginPath();g.arc(x+s*.09,y-s*.76,s*.2,Math.PI*.6,Math.PI*1.4);g.stroke();break}
    case'sword':{g.save();g.translate(x,y);g.rotate(-.6+atk*1.8);poly(g,[[-s*.045,0],[s*.045,0],[s*.055,-s*.78],[0,-s*.92],[-s*.055,-s*.78]],hgrad(g,-s*.05,s*.05,'#b8c4d0','#ffffff'),lw*.8);g.strokeStyle='rgba(120,140,160,.6)';g.lineWidth=lw*.3;g.beginPath();g.moveTo(0,-s*.05);g.lineTo(0,-s*.8);g.stroke();poly(g,[[-s*.17,-s*.05],[s*.17,-s*.05],[s*.17,s*.02],[-s*.17,s*.02]],'#c89a3a',lw*.6);g.restore();break}
    case'axe':{g.save();g.translate(x,y);g.rotate(-.5+atk*1.8);limb(g,0,s*.12,0,-s*.72,'#8b5a2b',s*.075);g.beginPath();g.moveTo(0,-s*.72);g.quadraticCurveTo(s*.42,-s*.86,s*.38,-s*.44);g.lineTo(0,-s*.52);g.closePath();g.fillStyle=hgrad(g,0,s*.4,'#9aa4ae','#eef2f6');g.fill();olStroke(g,lw*.8);g.restore();break}
    case'club':{g.save();g.translate(x,y);g.rotate(-.5+atk*1.8);poly(g,[[-s*.05,s*.1],[s*.05,s*.1],[s*.17,-s*.75],[-s*.17,-s*.75]],hgrad(g,-s*.17,s*.17,'#6a3f1a','#a8743f'),lw);blob(g,0,-s*.78,s*.19,s*.13,'#7a4b22',lw);for(let i=0;i<3;i++){poly(g,[[-s*.1+i*s*.1,-s*.86],[-s*.07+i*s*.1,-s*.98],[-s*.04+i*s*.1,-s*.86]],'#ddd',lw*.4)}g.restore();break}
    case'spear':{g.save();g.translate(x,y);g.rotate(.2+atk*.6);limb(g,-s*.1,s*.5,s*.15,-s*.9,'#8b5a2b',s*.065);poly(g,[[s*.12,-s*.88],[s*.25,-s*1.0],[s*.21,-s*1.24],[s*.08,-s*.98]],hgrad(g,s*.08,s*.25,'#b8c4d0','#ffffff'),lw*.7);g.fillStyle='#d6403a';g.beginPath();g.moveTo(s*.13,-s*.88);g.lineTo(s*.05,-s*.7);g.lineTo(s*.16,-s*.75);g.fill();g.restore();break}
    case'bomb':{blob(g,x+s*.12,y-s*.05,s*.21,s*.21,'#2d2d38',lw);g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(x+s*.06,y-s*.12,s*.06,0,7);g.fill();g.strokeStyle='#c9a060';g.lineWidth=lw*.8;g.beginPath();g.moveTo(x+s*.22,y-s*.22);g.quadraticCurveTo(x+s*.3,y-s*.42,x+s*.2,y-s*.47);g.stroke();glow(g,x+s*.2,y-s*.48,s*.18,'#ffcc33',.8);g.fillStyle=Math.sin(t*12)>0?'#ffeb3b':'#ff6a2a';g.beginPath();g.arc(x+s*.2,y-s*.48,s*.06,0,7);g.fill();break}
    case'book':{poly(g,[[x-s*.05,y-s*.22],[x+s*.33,y-s*.3],[x+s*.33,y+s*.08],[x-s*.05,y+s*.15]],sp.orb||'#b33',lw*.8);g.fillStyle='#fff6d8';g.fillRect(x-s*.02,y-s*.2,s*.04,s*.33);glow(g,x+s*.15,y-s*.1,s*.3,'#fff2a8',.5);g.fillStyle='#ffe08a';g.fillRect(x+s*.06,y-s*.17,s*.18,s*.04);break}
    case'lute':{blob(g,x+s*.1,y+s*.05,s*.21,s*.17,'#c47a3a',lw);limb(g,x+s*.15,y-s*.05,x+s*.46,y-s*.46,'#7a4b22',s*.05);g.fillStyle='#3a2516';g.beginPath();g.arc(x+s*.1,y+s*.03,s*.055,0,7);g.fill();break}
    case'star':{g.save();g.translate(x+s*.15,y-s*.05);g.rotate(t*8);poly(g,[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4,r=i%2?s*.07:s*.21;return[Math.cos(a)*r,Math.sin(a)*r]}),'#dfe6ee',lw*.7);g.restore();break}
    case'coin':{glow(g,x+s*.1,y-s*.05,s*.4,'#ffd54a',.6);blob(g,x+s*.1,y-s*.05,s*.17,s*.17,vgrad(g,y-s*.22,y+s*.12,'#fff09a','#e0a020'),lw*.8);g.fillStyle='#a8700b';g.font=`900 ${s*.2|0}px sans-serif`;g.textAlign='center';g.fillText('$',x+s*.1,y+s*.02);break}
  }}

/* ---------- enemies ---------- */
const ENEMY_ART={
  grunt:(g,x,y,s,an)=>drawHumanoid(g,x,y,s,{skin:'#8fd16a',body:'#7a5a3a',legs:'#4a3a2a',weapon:'club',eyes:'angry',blush:false,ears:1,eyeCol:'#c03020'},an),
  runner:(g,x,y,s,an)=>drawHumanoid(g,x,y,s*.9,{skin:'#c8e07a',body:'#9b3b3b',legs:'#3a2a2a',weapon:'sword',eyes:'angry',blush:false,hat:'band',hatCol:'#2a2a2a',ears:1,eyeCol:'#c03020'},an),
  shield:(g,x,y,s,an)=>{drawHumanoid(g,x,y,s,{skin:'#8fbf6a',body:'#5b6b7b',armor:'#9aa8b6',legs:'#3a3a44',weapon:'axe',eyes:'angry',blush:false,hat:'helm',hatCol:'#7d8b99',tusks:1},an);const d=an.dir||1;g.save();g.translate(x,y);g.scale(d,1);g.beginPath();g.ellipse(s*.48,-s*.85,s*.3,s*.44,0,0,7);g.fillStyle=hgrad(g,s*.2,s*.8,'#6a3f1a','#a8743f');g.fill();olStroke(g,s*.09);g.strokeStyle='#cfd6de';g.lineWidth=s*.07;g.beginPath();g.ellipse(s*.48,-s*.85,s*.22,s*.36,0,0,7);g.stroke();blob(g,s*.5,-s*.85,s*.1,s*.1,'#e6ecf2',s*.05);g.restore()},
  archer:(g,x,y,s,an)=>drawHumanoid(g,x,y,s,{skin:'#9fd17a',body:'#4a6b3a',legs:'#3a2a1a',weapon:'bow',eyes:'angry',blush:false,hat:'hood',hatCol:'#3c5a2c',ears:1,eyeCol:'#c03020'},an),
  skeleton:(g,x,y,s,an)=>drawHumanoid(g,x,y,s,{skin:'#f1efe6',body:'#d9d4c4',legs:'#e6e2d6',weapon:'sword',eyes:'hollow',blush:false,ribs:1,teeth:1,boot:'#cfc9b8'},an),
  healer:(g,x,y,s,an)=>drawHumanoid(g,x,y,s,{skin:'#9fd17a',body:'#e0e0e0',body2:'#3bb37a',legs:'#555',weapon:'staff',orb:'#7dff9a',eyes:'angry',blush:false,hat:'hood',hatCol:'#2e8a5a',ears:1},an),
  brute:(g,x,y,s,an)=>drawHumanoid(g,x,y,s*1.55,{skin:'#7fae5a',body:'#6b4a2a',armor:'#7a7f88',legs:'#3a2a1a',weapon:'club',eyes:'angry',blush:false,hat:'horn',hatCol:'#6d727a',tusks:1,eyeCol:'#c03020'},an),
  bat:(g,x,y,s,an)=>{const t=an.t||0,f=Math.sin(t*10);const d=an.dir||1;g.save();g.translate(x,y);g.scale(d,1);if(an.flash>0&&'filter' in g)g.filter='brightness(2.4)';for(const k of[-1,1]){g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(k*s*.6,-s*.6*f-s*.2,k*s*1.05,-s*.1*f);g.quadraticCurveTo(k*s*.85,s*.02,k*s*.75,s*.16);g.quadraticCurveTo(k*s*.6,s*.02,k*s*.5,s*.2);g.quadraticCurveTo(k*s*.32,s*.04,0,s*.1);g.fillStyle=k<0?'#4b3266':'#5b3f7a';g.fill();olStroke(g,s*.08)}
    blob(g,0,0,s*.32,s*.3,vgrad(g,-s*.3,s*.3,'#8a62b8','#4b3266'),s*.08);poly(g,[[-s*.2,-s*.2],[-s*.12,-s*.45],[-s*.04,-s*.24]],'#5b3f7a',s*.05);poly(g,[[s*.2,-s*.2],[s*.12,-s*.45],[s*.04,-s*.24]],'#5b3f7a',s*.05);g.save();g.globalCompositeOperation='lighter';g.fillStyle='#ffdd33';g.beginPath();g.arc(s*.11,-s*.04,s*.065,0,7);g.arc(-s*.11,-s*.04,s*.065,0,7);g.fill();g.restore();poly(g,[[-s*.06,s*.12],[-s*.03,s*.22],[0,s*.12]],'#fff',0);poly(g,[[s*.06,s*.12],[s*.03,s*.22],[0,s*.12]],'#fff',0);g.restore()},
  slime:(g,x,y,s,an)=>{const t=an.t||0,sq=1+Math.sin(t*4)*.12;const c=an.col||'#5ad1ff';g.save();if(an.flash>0&&'filter' in g)g.filter='brightness(2)';g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(x,y,s*.58,s*.14,0,0,7);g.fill();g.beginPath();g.moveTo(x-s*.58*sq,y);g.quadraticCurveTo(x-s*.58,y-s*.92/sq,x,y-s*.98/sq);g.quadraticCurveTo(x+s*.58,y-s*.92/sq,x+s*.58*sq,y);g.closePath();g.fillStyle=vgrad(g,y-s,y,shadeC(c,.3),shadeC(c,-.25));g.globalAlpha=.92;g.fill();g.globalAlpha=1;olStroke(g,s*.08);
    g.fillStyle='rgba(255,255,255,.65)';g.beginPath();g.ellipse(x-s*.22,y-s*.66/sq,s*.11,s*.06,-.5,0,7);g.fill();g.beginPath();g.arc(x+s*.25,y-s*.3,s*.05,0,7);g.fill();const d=an.dir||1;for(const ex of[-.14,.1]){blob(g,x+ex*s*d,y-s*.47/sq,s*.075,s*.09,'#fff',s*.03);g.fillStyle=OL;g.beginPath();g.arc(x+ex*s*d-s*.02*d,y-s*.46/sq,s*.04,0,7);g.fill()}g.restore()},
  ghost:(g,x,y,s,an)=>{const t=an.t||0;g.save();g.globalAlpha=an.phase?.3:.92;const yy=y-s*.7+Math.sin(t*2)*s*.1;const d=an.dir||1;
    g.beginPath();g.moveTo(x-s*.46,yy+s*.5);g.lineTo(x-s*.46,yy-s*.2);g.arc(x,yy-s*.2,s*.46,Math.PI,0);g.lineTo(x+s*.46,yy+s*.5);for(let i=0;i<4;i++){const xa=x+s*.46-s*.23*(i+1),w=Math.sin(t*4+i)*s*.06;g.quadraticCurveTo(xa+s*.115,yy+s*.32+w,xa,yy+s*.5)}g.closePath();g.fillStyle=vgrad(g,yy-s*.66,yy+s*.5,'#ffffff','#b8c8f0');g.fill();olStroke(g,s*.08);
    g.fillStyle='#223';g.beginPath();g.ellipse(x-s*.13*d,yy-s*.25,s*.08,s*.13,0,0,7);g.ellipse(x+s*.15*d,yy-s*.25,s*.08,s*.13,0,0,7);g.fill();g.beginPath();g.ellipse(x+s*.02*d,yy+s*.02,s*.08,s*.1,0,0,7);g.fill();g.restore();if(!an.phase)glow(g,x,yy,s*.9,'rgba(160,190,255,.5)',.5)},
  catapult:(g,x,y,s,an)=>{const atk=an.atk||0;const d=an.dir||1;g.save();g.translate(x,y);g.scale(d,1);if(an.flash>0&&'filter' in g)g.filter='brightness(2)';g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(0,0,s*.95,s*.16,0,0,7);g.fill();
    poly(g,[[-s*.85,-s*.25],[s*.85,-s*.25],[s*.72,-s*.48],[-s*.72,-s*.48]],vgrad(g,-s*.5,-s*.25,'#a8743f','#6a3f1a'),s*.08);poly(g,[[s*.05,-s*.48],[s*.35,-s*.48],[s*.28,-s*1.0],[s*.12,-s*1.0]],'#8b5a2b',s*.07);
    for(const wx of[-s*.52,s*.52]){blob(g,wx,-s*.2,s*.24,s*.24,'#6b4422',s*.08);g.strokeStyle='#3a2516';g.lineWidth=s*.04;for(let k=0;k<4;k++){const a=k*Math.PI/4+(an.t||0)*.5;g.beginPath();g.moveTo(wx-Math.cos(a)*s*.2,-s*.2-Math.sin(a)*s*.2);g.lineTo(wx+Math.cos(a)*s*.2,-s*.2+Math.sin(a)*s*.2);g.stroke()}blob(g,wx,-s*.2,s*.07,s*.07,'#c9a060',s*.03)}
    g.save();g.translate(s*.2,-s*.9);g.rotate(-1.1+atk*1.5);limb(g,0,0,-s*1.1,0,'#a0703a',s*.1);blob(g,-s*1.12,-s*.08,s*.19,s*.13,'#6b4422',s*.07);if(atk<.5)blob(g,-s*1.12,-s*.2,s*.14,s*.14,'#8a8f98',s*.06);g.restore();
    drawHumanoid(g,-s*.55,-s*.45,s*.55,{skin:'#8fd16a',body:'#7a5a3a',eyes:'angry',blush:false,ears:1,weapon:'none'},{t:an.t,noShadow:1});g.restore()},
  golem:(g,x,y,s,an)=>{const t=an.t||0,walk=an.walk?1:0,sw=walk?Math.sin(t*1.5)*.3:0,atk=an.atk||0;const d=an.dir||1;g.save();g.translate(x,y);g.scale(d,1);if(an.flash>0&&'filter' in g)g.filter='brightness(2)';const k=s*1.9;g.fillStyle='rgba(0,0,0,.24)';g.beginPath();g.ellipse(0,0,k*.62,k*.14,0,0,7);g.fill();
    const st=(pts)=>poly(g,pts,hgrad(g,-k*.4,k*.4,'#78756e','#b8b5ac'),k*.045);
    st([[k*(-.35+sw*.2),-k*.45],[k*(-.09+sw*.2),-k*.45],[k*(-.07+sw*.3),0],[k*(-.37+sw*.3),0]]);st([[k*(.09-sw*.2),-k*.45],[k*(.35-sw*.2),-k*.45],[k*(.37-sw*.3),0],[k*(.07-sw*.3),0]]);
    st([[-k*.44,-k*1.27],[k*.44,-k*1.27],[k*.37,-k*.42],[-k*.37,-k*.42]]);g.strokeStyle='rgba(42,27,18,.4)';g.lineWidth=k*.02;g.beginPath();g.moveTo(-k*.2,-k*1.2);g.lineTo(-k*.1,-k*.9);g.lineTo(-k*.25,-k*.6);g.moveTo(k*.25,-k*1.1);g.lineTo(k*.15,-k*.75);g.stroke();
    g.fillStyle='#6fa04a';g.beginPath();g.ellipse(-k*.25,-k*1.25,k*.15,k*.05,0,0,7);g.fill();glow(g,0,-k*.85,k*.35,'#6fe0ff',.8);blob(g,0,-k*.85,k*.09,k*.09,'#bff4ff',k*.03);
    st([[-k*.22,-k*1.62],[k*.24,-k*1.62],[k*.24,-k*1.27],[-k*.22,-k*1.27]]);glow(g,k*.06,-k*1.45,k*.18,'#ff7a3a',.9);g.fillStyle='#ffb07a';g.fillRect(-k*.04,-k*1.48,k*.08,k*.05);g.fillRect(k*.11,-k*1.48,k*.08,k*.05);
    g.save();g.translate(k*.44,-k*1.15);g.rotate(-.3+atk*1.6);st([[-k*.1,0],[k*.1,0],[k*.15,k*.62],[-k*.15,k*.62]]);g.restore();g.restore()},
};
const BOSS_ART={
  ogre:(g,x,y,s,an)=>drawHumanoid(g,x,y,s*2.6,{skin:'#d98c6a',body:'#7a3b2a',armor:'#5e5146',legs:'#3a2a1a',weapon:'club',eyes:'angry',blush:false,hat:'crown',beard:'#5a3a2a',tusks:1,cape:'#8a1a2a',eyeCol:'#c03020'},an),
  lich:(g,x,y,s,an)=>{glow(g,x,y-s*2.4,s*2.6,'rgba(180,90,255,.6)',.6);drawHumanoid(g,x,y,s*2.3,{skin:'#d8e4e8',body:'#3b2a5a',body2:'#6b3bb0',legs:'#222',weapon:'staff',orb:'#b45aff',eyes:'hollow',eyeGlow:'#b45aff',teeth:1,blush:false,hat:'crown',cape:'#2a1a40'},an)},
  dragon:(g,x,y,s,an)=>{const t=an.t||0,f=Math.sin(t*4);const d=an.dir||1;const k=s*2.2;g.save();g.translate(x,y);g.scale(d,1);if(an.flash>0&&'filter' in g)g.filter='brightness(2)';
    const wing=(sg,col)=>{g.beginPath();g.moveTo(-k*.1,-k*.2);g.quadraticCurveTo(-k*.4,-k*1.2*f*sg-k*.4,k*.3,-k*1.3*f*sg-k*.6);g.lineTo(k*.22,-k*.9*f*sg-k*.3);g.lineTo(k*.15,-k*.6*f*sg-k*.2);g.lineTo(k*.2,-k*.2);g.closePath();g.fillStyle=col;g.fill();olStroke(g,k*.04);g.strokeStyle='rgba(42,27,18,.5)';g.lineWidth=k*.02;g.beginPath();g.moveTo(-k*.05,-k*.2);g.lineTo(k*.3,-k*1.3*f*sg-k*.6);g.stroke()};
    wing(.8,'#bdb5a2');
    g.beginPath();g.moveTo(-k*1.0,k*.05);g.quadraticCurveTo(-k*.45,-k*.15,0,-k*.05);g.quadraticCurveTo(k*.5,-k*.1,k*.65,-k*.45);g.lineTo(k*.85,-k*.35);g.quadraticCurveTo(k*.6,k*.2,0,k*.2);g.quadraticCurveTo(-k*.5,k*.2,-k*1.0,k*.05);g.fillStyle=vgrad(g,-k*.3,k*.2,'#fbf7ec','#c8bfa8');g.fill();olStroke(g,k*.04);
    for(let i=0;i<6;i++){g.strokeStyle=OL;g.lineWidth=k*.022;g.beginPath();g.moveTo(-k*.45+i*k*.12,-k*.06);g.lineTo(-k*.45+i*k*.12,k*.15);g.stroke()}
    for(let i=0;i<5;i++)poly(g,[[-k*.8+i*k*.15,-k*.02],[-k*.74+i*k*.15,-k*.14],[-k*.68+i*k*.15,-k*.04]],'#a89f8a',k*.015);
    wing(1,'#ece6d8');
    blob(g,k*.84,-k*.45,k*.21,k*.14,'#ece6d8',k*.04);glow(g,k*.9,-k*.5,k*.15,'#ff3b3b',.9);g.fillStyle='#ff6a5a';g.beginPath();g.arc(k*.9,-k*.5,k*.035,0,7);g.fill();
    for(let i=0;i<3;i++)poly(g,[[k*.88+i*k*.04,-k*.36],[k*.9+i*k*.04,-k*.3],[k*.92+i*k*.04,-k*.36]],'#fff',k*.01);
    g.beginPath();g.moveTo(k*.72,-k*.55);g.lineTo(k*.6,-k*.82);g.lineTo(k*.8,-k*.58);g.fillStyle='#bdb5a2';g.fill();olStroke(g,k*.025);g.restore()},
  titanSlime:(g,x,y,s,an)=>{ENEMY_ART.slime(g,x,y,s*3.2,{...an,col:'#ff7ad1'});drawHat(g,'crown','#ffcc33',x,y-s*3.3,s*1.4,s*.15,an.t||0)},
};

/* ---------- castle ---------- */
function castleFloors(L){return Math.min(3,1+Math.floor((L-1)/8))}
function castleTier(L){return L<8?0:L<20?1:L<40?2:3}
function heroSlotPos(i,L){const f=Math.floor(i/3),k=i%3;const baseY=GROUND-132-f*150;return[235+(k-1)*62,baseY]}
const CASTLE_PAL=[{st:'#b9824a',rf:'#c8553d'},{st:'#b0aaa0',rf:'#3d6fc8'},{st:'#a4abbd',rf:'#7b3bd6'},{st:'#d2c39a',rf:'#e0a41a'}];
let CASTLE_CACHE=null;
function castleStatic(L){const key=castleFloors(L)+'-'+castleTier(L)+'-'+SCALE+'-'+DPR;if(CASTLE_CACHE&&CASTLE_CACHE.key===key)return CASTLE_CACHE;
  const W0=420,H0=GROUND+40;const c=document.createElement('canvas');c.width=Math.ceil(W0*SCALE*DPR);c.height=Math.ceil(H0*SCALE*DPR);const g=c.getContext('2d');g.scale(SCALE*DPR,SCALE*DPR);
  drawCastleStatic(g,L);CASTLE_CACHE={key,c,W0,H0};return CASTLE_CACHE}
function drawCastleStatic(g,L){const x=235,floors=castleFloors(L),tier=castleTier(L),w=230,r=rngA(99);const pal=CASTLE_PAL[tier];const stone=pal.st,dark=shadeC(stone,-.3);
  g.fillStyle='rgba(20,10,0,.25)';g.beginPath();g.ellipse(x,GROUND+8,w*.78,24,0,0,7);g.fill();
  for(let f=0;f<floors;f++){const y0=GROUND-f*150,y1=y0-150,ww=w-f*14,xl=x-ww/2;
    if(tier===0){g.save();g.beginPath();g.rect(xl,y1,ww,150);g.clip();for(let i=0;i<8;i++){const yy=y1+i*19;g.beginPath();g.ellipse(x,yy+9,ww/2+12,11,0,0,7);g.fillStyle=vgrad(g,yy,yy+20,'#d09a5a','#8a5a2a');g.fill();olStroke(g,2.5);for(const ex of[xl+6,xl+ww-6]){blob(g,ex,yy+9,7,8,'#e8c08a',2);g.strokeStyle='rgba(120,70,30,.6)';g.lineWidth=1;g.beginPath();g.arc(ex,yy+9,3.5,0,7);g.stroke()}}g.restore();g.strokeStyle=OL;g.lineWidth=4;g.strokeRect(xl,y1,ww,150)}
    else{g.fillStyle=stone;g.fillRect(xl,y1,ww,150);
      for(let row=0;row<6;row++){const yy=y1+row*25;const off=(row%2)*.5;for(let c2=-1;c2<6;c2++){const bx=xl+(c2+off)*ww/5,bw=ww/5;const v=(r()-.5)*.16;g.fillStyle=shadeC(stone,v);g.fillRect(Math.max(xl,bx)+1.5,yy+1.5,Math.min(bw,xl+ww-bx)-3,22);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(Math.max(xl,bx)+1.5,yy+1.5,Math.min(bw,xl+ww-bx)-3,3)}}
      g.fillStyle=hgrad(g,xl,xl+ww,'rgba(255,255,255,.18)','rgba(0,0,0,.25)');g.fillRect(xl,y1,ww,150);
      for(let m=0;m<3;m++){const mx=xl+r()*ww,my=y1+100+r()*45;g.fillStyle='rgba(90,140,60,.55)';g.beginPath();g.ellipse(mx,my,10+r()*14,5+r()*4,0,0,7);g.fill()}
      g.strokeStyle=OL;g.lineWidth=4;g.strokeRect(xl,y1,ww,150);if(tier>=2){g.fillStyle='#e6c25a';g.fillRect(xl,y1+146,ww,5);g.strokeStyle=OL;g.lineWidth=1.5;g.strokeRect(xl,y1+146,ww,5)}}
    // balcony
    poly(g,[[xl-20,y1+18],[xl+ww+20,y1+18],[xl+ww+13,y1+34],[xl-13,y1+34]],tier===0?vgrad(g,y1+18,y1+34,'#b07a3a','#7a4b22'):vgrad(g,y1+18,y1+34,shadeC(stone,.15),shadeC(stone,-.25)),3.5);
    for(let k=0;k<8;k++){const bx=xl-12+k*(ww+24)/7;g.fillStyle=tier===0?'#7a4b22':dark;g.fillRect(bx-3,y1+34,6,16);g.strokeStyle=OL;g.lineWidth=2;g.strokeRect(bx-3,y1+34,6,16)}
    if(f===0){// gate
      g.beginPath();g.moveTo(x-32,y0);g.lineTo(x-32,y0-58);g.arc(x,y0-58,32,Math.PI,0);g.lineTo(x+32,y0);g.closePath();g.fillStyle=vgrad(g,y0-90,y0,'#5a3820','#3a2312');g.fill();olStroke(g,4);
      g.strokeStyle='#2a1a10';g.lineWidth=2;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(x+i*12,y0);g.lineTo(x+i*12,y0-58-Math.sqrt(Math.max(0,1024-(i*12)**2))+2);g.stroke()}
      g.fillStyle='#8a8f98';for(const yy of[y0-20,y0-50]){g.fillRect(x-30,yy,60,5);for(let i=-2;i<=2;i++){g.beginPath();g.arc(x+i*12,yy+2.5,2.5,0,7);g.fill()}}
      if(tier>=1){for(let i=0;i<7;i++){const a=Math.PI+i*Math.PI/6;poly(g,[[x+Math.cos(a)*32,y0-58+Math.sin(a)*32],[x+Math.cos(a)*44,y0-58+Math.sin(a)*44],[x+Math.cos(a+.5)*44,y0-58+Math.sin(a+.5)*44],[x+Math.cos(a+.5)*32,y0-58+Math.sin(a+.5)*32]],shadeC(stone,.1),2)}}
      if(tier>=1){blob(g,x,y0-108,13,13,vgrad(g,y0-120,y0-96,'#fff09a','#e0a020'),3);g.fillStyle='#c33';g.beginPath();g.moveTo(x,y0-116);g.lineTo(x+6,y0-104);g.lineTo(x-6,y0-104);g.fill()}}
    else{g.beginPath();g.moveTo(x-17,y0-48);g.lineTo(x-17,y0-80);g.arc(x,y0-80,17,Math.PI,0);g.lineTo(x+17,y0-48);g.closePath();g.fillStyle='#2a3248';g.fill();olStroke(g,3);g.strokeStyle=OL;g.lineWidth=2;g.beginPath();g.moveTo(x,y0-97);g.lineTo(x,y0-48);g.moveTo(x-17,y0-70);g.lineTo(x+17,y0-70);g.stroke()}
    if(tier>=2){for(const k of[-1,1]){const bx=x+k*(ww/2-24);poly(g,[[bx-13,y0-132],[bx+13,y0-132],[bx+13,y0-68],[bx,y0-78],[bx-13,y0-68]],vgrad(g,y0-132,y0-68,tier===3?'#9a5af0':'#e8584a',tier===3?'#5a1ab0':'#a8201a'),3);blob(g,bx,y0-108,6,6,'#ffd54a',1.5);g.fillStyle='#e6c25a';g.fillRect(bx-15,y0-136,30,5)}}}
  // battlements
  const ty=GROUND-150*floors,tw=w-floors*14+20;
  for(let k=0;k<6;k++){const bx=x-tw/2+k*(tw/5.0)-10;poly(g,[[bx,ty],[bx+20,ty],[bx+20,ty-24],[bx,ty-24]],tier===0?vgrad(g,ty-24,ty,'#d09a5a','#8a5a2a'):vgrad(g,ty-24,ty,shadeC(stone,.15),shadeC(stone,-.2)),3.5)}
  // roof
  const rh=[90,120,150,175][tier],rc=pal.rf;const rx0=x-tw/2-16,rx1=x+tw/2+16,ry=ty-22,top=ry-rh;
  g.beginPath();g.moveTo(rx0,ry);g.quadraticCurveTo(x-tw*.2,ry-rh*.45,x,top);g.quadraticCurveTo(x+tw*.2,ry-rh*.45,rx1,ry);g.closePath();g.fillStyle=hgrad(g,rx0,rx1,shadeC(rc,.25),shadeC(rc,-.3));g.fill();
  g.save();g.clip();for(let i=0;i<10;i++){const yy=ry-i*18;g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=3;g.beginPath();g.moveTo(rx0,yy);g.lineTo(rx1,yy);g.stroke();for(let j=0;j<12;j++){const xx=rx0+j*24+(i%2)*12;g.beginPath();g.moveTo(xx,yy);g.lineTo(xx,yy-18);g.stroke()}}g.restore();
  g.beginPath();g.moveTo(rx0,ry);g.quadraticCurveTo(x-tw*.2,ry-rh*.45,x,top);g.quadraticCurveTo(x+tw*.2,ry-rh*.45,rx1,ry);g.closePath();olStroke(g,4);
  if(tier>=2){g.strokeStyle='#e6c25a';g.lineWidth=5;g.beginPath();g.moveTo(rx0+4,ry-2);g.lineTo(rx1-4,ry-2);g.stroke()}
  blob(g,x,top,8,8,tier>=2?'#ffd54a':'#c9a060',2.5);
  // palisade stakes in front
  for(let i=0;i<5;i++){const sx=362+i*16,sy=GROUND+18+(i%2)*14;g.save();g.translate(sx,sy);g.rotate(.32);poly(g,[[-8,0],[8,0],[8,-60],[0,-78],[-8,-60]],hgrad(g,-8,8,'#a8743f','#d9a868'),3);g.fillStyle='#f0d2a0';g.beginPath();g.moveTo(-8,-60);g.lineTo(0,-78);g.lineTo(8,-60);g.fill();olStroke(g,2);g.restore()}
  return{top:top-55}}
function drawCastle(g,L,hpR,t,hit){const c=castleStatic(L);const x=235,floors=castleFloors(L),tier=castleTier(L);
  g.save();if(hit>0)g.translate((Math.random()-.5)*hit*8,0);g.drawImage(c.c,0,0,c.W0,c.H0);
  // flag
  const ty=GROUND-150*floors,rh=[90,120,150,175][tier],fy=ty-22-rh,rc=CASTLE_PAL[tier].rf;limb(g,x,fy,x,fy-58,'#6b4a2b',4);
  g.beginPath();g.moveTo(x+2,fy-58);for(let i=0;i<=12;i++)g.lineTo(x+2+i*6,fy-58+Math.sin(t*4-i*.55)*4+i*.5);for(let i=12;i>=0;i--)g.lineTo(x+2+i*6,fy-32+Math.sin(t*4-i*.55)*4+i*.5);g.closePath();g.fillStyle=hgrad(g,x,x+76,shadeC(rc,.2),shadeC(rc,-.2));g.fill();olStroke(g,3);
  blob(g,x+30,fy-45+Math.sin(t*4-2.5)*4,7,7,'#ffd54a',1.5);
  // torches + window glow
  for(let f=0;f<floors;f++){const y0=GROUND-f*150,ww=230-f*14;for(const k of[-1,1]){const tx=x+k*(ww/2+4),tyy=y0-95;g.fillStyle='#4a3020';g.fillRect(tx-3,tyy,6,18);g.strokeStyle=OL;g.lineWidth=2;g.strokeRect(tx-3,tyy,6,18);
      const fl=1+Math.sin(t*12+f*3+k)*.15+Math.sin(t*23+k)*.08;glow(g,tx,tyy-8,60*fl,'rgba(255,170,60,.55)',.8);g.beginPath();g.moveTo(tx-6,tyy);g.quadraticCurveTo(tx-7,tyy-12*fl,tx,tyy-22*fl);g.quadraticCurveTo(tx+7,tyy-12*fl,tx+6,tyy);g.fillStyle='#ff8a2a';g.fill();g.beginPath();g.moveTo(tx-3,tyy);g.quadraticCurveTo(tx-3,tyy-8,tx,tyy-13*fl);g.quadraticCurveTo(tx+3,tyy-8,tx+3,tyy);g.fillStyle='#fff08a';g.fill()}
    if(f>0)glow(g,x,y0-72,34,'rgba(255,190,90,.5)',.7+Math.sin(t*3+f)*.1)}
  // damage cracks/smoke/fire
  if(hpR<.75){g.strokeStyle='rgba(30,15,5,.8)';g.lineWidth=2.5;const r=rngA(7);const n=Math.floor((1-hpR)*14);for(let i=0;i<n;i++){const cx=x-90+r()*180,cy=GROUND-20-r()*150*floors;g.beginPath();g.moveTo(cx,cy);let px=cx,py=cy;for(let j=0;j<4;j++){px+=(r()-.5)*24;py+=r()*14;g.lineTo(px,py)}g.stroke()}}
  g.restore();return{top:fy-58}}
/* ---------- towers ---------- */
function drawTower(g,type,L,x,t,atk){const y=GROUND+5;g.save();g.fillStyle='rgba(20,10,0,.24)';g.beginPath();g.ellipse(x,y,50,13,0,0,7);g.fill();
  const lv=Math.min(3,Math.floor((L-1)/5));const wood=(x0,x1)=>hgrad(g,x0,x1,'#7a4b22','#c88a4a');
  // stone base for all
  poly(g,[[x-42,y+4],[x+42,y+4],[x+36,y-14],[x-36,y-14]],vgrad(g,y-14,y+4,'#b8b5ac','#78756e'),3);
  switch(type){
    case'ballista':{poly(g,[[x-34,y-14],[x+34,y-14],[x+24,y-74],[x-24,y-74]],wood(x-34,x+34),4);g.strokeStyle=OL;g.lineWidth=2.5;g.beginPath();g.moveTo(x-30,y-20);g.lineTo(x+22,y-70);g.moveTo(x+30,y-20);g.lineTo(x-22,y-70);g.stroke();
      g.save();g.translate(x,y-86);g.rotate(-.12-atk*.15);poly(g,[[-34,-6],[44,-4],[44,4],[-34,6]],'#6a3f1a',3);g.beginPath();g.arc(30,0,36,-1.3,1.3);olStroke(g,8);g.strokeStyle='#c88a4a';g.lineWidth=5;g.stroke();g.strokeStyle='#eee';g.lineWidth=1.5;g.beginPath();g.moveTo(30+Math.cos(-1.3)*36,Math.sin(-1.3)*36);g.lineTo(-20+atk*30,0);g.lineTo(30+Math.cos(1.3)*36,Math.sin(1.3)*36);g.stroke();if(atk<.1){poly(g,[[-20,-2],[50,-2],[60,0],[50,2],[-20,2]],'#dfe6ee',1.5)}g.restore();break}
    case'flame':{poly(g,[[x-30,y-14],[x+30,y-14],[x+20,y-104],[x-20,y-104]],hgrad(g,x-30,x+30,'#6a2a20','#b05a40'),4);for(let i=0;i<4;i++){g.strokeStyle='rgba(42,27,18,.4)';g.lineWidth=2;g.beginPath();g.moveTo(x-28+i*2,y-30-i*20);g.lineTo(x+28-i*2,y-30-i*20);g.stroke()}
      poly(g,[[x-26,y-104],[x+26,y-104],[x+30,y-118],[x-30,y-118]],'#4a2a20',3);glow(g,x,y-140,90,'rgba(255,120,30,.7)',.8+Math.sin(t*8)*.1);
      for(let i=0;i<3;i++){const fl=1+Math.sin(t*9+i*2)*.18;g.beginPath();g.moveTo(x-20+i*4,y-118);g.quadraticCurveTo(x-16+i*2,y-145*fl,x+Math.sin(t*5+i)*4,y-(172-i*22)*fl);g.quadraticCurveTo(x+16-i*2,y-145*fl,x+20-i*4,y-118);g.fillStyle=['#ff5a1f','#ffa51f','#fff08a'][i];g.fill()}break}
    case'frost':{glow(g,x,y-90,110,'rgba(140,220,255,.6)',.7+Math.sin(t*2)*.15);const fy=-Math.sin(t*2)*6;poly(g,[[x,y-160+fy],[x+28,y-95+fy],[x,y-28+fy],[x-28,y-95+fy]],vgrad(g,y-160,y-28,'#ffffff','#7fd8ff'),4);poly(g,[[x,y-160+fy],[x+9,y-95+fy],[x,y-28+fy]],'rgba(255,255,255,.6)');
      for(let i=0;i<3;i++){const a=t*1.5+i*2.1;blob(g,x+Math.cos(a)*42,y-95+Math.sin(a)*12+fy,6,10,'#bff4ff',2)}break}
    case'tesla':{poly(g,[[x-28,y-14],[x+28,y-14],[x+10,y-112],[x-10,y-112]],hgrad(g,x-28,x+28,'#4a5268','#8a92a8'),4);for(let i=0;i<4;i++)blob(g,x,y-34-i*22,22-i*3,6,vgrad(g,y-40-i*22,y-28-i*22,'#ffe08a','#b8862a'),2.5);glow(g,x,y-124,70,'rgba(140,255,255,.7)',.7+Math.random()*.3);blob(g,x,y-124,17,17,'#bff8ff',3.5);
      if(Math.random()<.4){g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(180,250,255,.95)';g.lineWidth=2;g.beginPath();g.moveTo(x,y-124);let px=x,py=y-124;for(let i=0;i<5;i++){px+=(Math.random()-.5)*26;py-=Math.random()*10;g.lineTo(px,py)}g.stroke();g.restore()}break}
    case'mortar':{poly(g,[[x-38,y-14],[x+38,y-14],[x+30,y-48],[x-30,y-48]],vgrad(g,y-48,y-14,'#9a9da8','#5a5d68'),4);g.save();g.translate(x,y-48);g.rotate(-.7+atk*.1);poly(g,[[-15,0],[15,0],[19,-62],[-19,-62]],hgrad(g,-19,19,'#3a3d48','#6a6d78'),4);blob(g,0,-62,19,6,'#1a1d28',3);g.fillStyle='#c9a060';g.fillRect(-17,-30,34,6);g.restore();break}
  }
  for(let i=0;i<=lv;i++){blob(g,x-12+i*8,y+20,4,4,'#ffd54a',1.5)}
  g.restore()}
function drawPad(g,x,t){const y=GROUND+5;blob(g,x,y,46,13,vgrad(g,y-13,y+13,'#c8b08a','#8a7454'),3);blob(g,x,y-2,34,8,'rgba(255,255,255,.2)',0);const a=.5+.3*Math.sin((t||0)*3);g.globalAlpha=a;g.fillStyle='#fff';g.font='900 30px sans-serif';g.textAlign='center';g.strokeStyle=OL;g.lineWidth=4;g.strokeText('+',x,y+10);g.fillText('+',x,y+10);g.globalAlpha=1}

/* ---------- backgrounds ---------- */
const BIOMES=[
  {sky:['#5fb0e8','#a8dcf5','#e6f6ff'],far:'#8aaecb',mid:'#5f9e52',near:'#7cbd52',ground:['#e0bf82','#c49a5b'],grass:'#6db84a',tree:'#3f8f3f',name:'meadow',cap:1,amb:'leaf'},
  {sky:['#f09a4a','#f8c98a','#fff0cc'],far:'#d79a6a',mid:'#d0a060',near:'#e6bb78',ground:['#f0d090','#d6a860'],grass:'#c9b04a',tree:'#7a9a3a',name:'desert',amb:'sand'},
  {sky:['#7aa6d8','#c4dcf2','#f4faff'],far:'#a8c0d8',mid:'#d0e0ee',near:'#eef5fb',ground:['#f8fbfe','#d0dcea'],grass:'#e8f0f8',tree:'#2f6b55',name:'snow',cap:1,amb:'snow'},
  {sky:['#2a1428','#6a2a32','#d0563a'],far:'#4a2a3a',mid:'#3a2626',near:'#4a3030',ground:['#5a3a30','#3a2420'],grass:'#7a3a2a',tree:'#2a1a1a',name:'volcano',amb:'ember'},
  {sky:['#0c1030','#202a5a','#3e4a8a'],far:'#283058',mid:'#222c52',near:'#2a3860',ground:['#4a4a6a','#30304a'],grass:'#2e5a52',tree:'#16283a',name:'night',amb:'firefly'},
];
function drawBackground(c2,b,seed,vill){const g=c2.getContext('2d');const W=c2.width,H=c2.height;const r=rngA(seed||7);g.setTransform(W/GW,0,0,H/GH,0,0);
  const sk=g.createLinearGradient(0,0,0,GROUND);sk.addColorStop(0,b.sky[0]);sk.addColorStop(.6,b.sky[1]);sk.addColorStop(1,b.sky[2]);g.fillStyle=sk;g.fillRect(0,0,GW,GH);
  // sun / moon
  if(b.name==='night'){for(let i=0;i<160;i++){g.fillStyle=`rgba(255,255,255,${.2+r()*.8})`;g.beginPath();g.arc(r()*GW,r()*GROUND*.65,r()*1.8,0,7);g.fill()}glowS(g,1250,140,180,'rgba(220,230,255,.45)');blob(g,1250,140,46,46,'#fff8e0',0);g.fillStyle='rgba(200,200,180,.5)';for(const [a,bb,rr] of[[-14,-8,9],[12,10,7],[6,-18,5]]){g.beginPath();g.arc(1250+a,140+bb,rr,0,7);g.fill()}}
  else if(b.name==='volcano'){glowS(g,1180,300,320,'rgba(255,120,40,.35)')}
  else{glowS(g,1300,130,300,'rgba(255,250,210,.55)');blob(g,1300,130,52,52,'#fffbe0',0);g.save();g.globalAlpha=.08;g.fillStyle='#fff';for(let i=0;i<7;i++){const a=-2.3+i*.22;g.beginPath();g.moveTo(1300,130);g.lineTo(1300+Math.cos(a)*1400,130+Math.sin(a)*1400+900);g.lineTo(1300+Math.cos(a+.08)*1400,130+Math.sin(a+.08)*1400+900);g.closePath();g.fill()}g.restore()}
  const ridge=(base,amp,step,rough)=>{const pts=[[0,base]];let x=0;while(x<=GW+step){pts.push([x+step*.5,base-amp*(.45+r()*.55)]);pts.push([x+step,base-amp*.15*r()-amp*rough*r()]);x+=step}return pts};
  const fillRidge=(pts,fill,ol,cap)=>{g.beginPath();g.moveTo(0,GH);pts.forEach(p=>g.lineTo(p[0],p[1]));g.lineTo(GW,GH);g.closePath();g.fillStyle=fill;g.fill();if(ol)olStroke(g,ol);
    if(cap){for(let i=1;i<pts.length-1;i++){const p=pts[i];if(p[1]<pts[i-1][1]&&p[1]<pts[i+1][1]&&p[1]<430){g.beginPath();g.moveTo(p[0],p[1]);const l=pts[i-1],rr=pts[i+1];g.lineTo(lerp(p[0],l[0],.3),lerp(p[1],l[1],.3));g.lineTo(lerp(p[0],l[0],.18),lerp(p[1],l[1],.18)+10);g.lineTo(p[0],p[1]+14);g.lineTo(lerp(p[0],rr[0],.2),lerp(p[1],rr[1],.2)+8);g.lineTo(lerp(p[0],rr[0],.3),lerp(p[1],rr[1],.3));g.closePath();g.fillStyle='rgba(255,255,255,.92)';g.fill()}}}};
  const haze=(y0,y1,a)=>{g.fillStyle=vgrad(g,y0,y1,'rgba(255,255,255,0)',hexA(b.sky[2],a));g.fillRect(0,y0,GW,y1-y0)};
  fillRidge(ridge(500,240,200,.2),vgrad(g,260,560,shadeC(b.far,.15),shadeC(b.far,-.1)),0,b.cap);haze(300,560,.55);
  fillRidge(ridge(580,170,150,.1),vgrad(g,400,640,shadeC(b.mid,.05),shadeC(b.mid,-.2)),2.5,b.name==='snow');haze(470,640,.35);
  // tree line
  const trees=[];for(let i=0;i<55;i++)trees.push([r()*GW,600+r()*45,22+r()*24]);trees.sort((a,c)=>a[1]-c[1]);
  for(const [x,y,s] of trees){if(b.name==='desert'){r()<.5?cactus(g,x,y,s*.8):palm(g,x,y,s)}else if(b.name==='volcano'){deadTree(g,x,y,s)}else if(b.name==='snow'||b.name==='night'&&r()<.5)pine(g,x,y,s*1.1,b.tree,b.name==='snow');else roundTree(g,x,y,s,b.tree,false)}
  // village behind castle (grows with village levels)
  drawVillage(g,b,vill||0,r);
  // near hills
  g.beginPath();g.moveTo(0,662);for(let x=0;x<=GW;x+=40)g.lineTo(x,652+Math.sin(x*.008)*12+Math.sin(x*.03)*3);g.lineTo(GW,GH);g.lineTo(0,GH);g.closePath();g.fillStyle=vgrad(g,640,GH,b.near,shadeC(b.near,-.2));g.fill();olStroke(g,3);
  // road
  g.beginPath();g.moveTo(0,GROUND-34);g.bezierCurveTo(500,GROUND-54,1000,GROUND-22,GW,GROUND-44);g.lineTo(GW,GH);g.lineTo(0,GH);g.closePath();g.fillStyle=vgrad(g,GROUND-50,GH,b.ground[0],b.ground[1]);g.fill();olStroke(g,3);
  g.save();g.clip();for(let i=0;i<120;i++){const px=r()*GW,py=GROUND-20+r()*150,rr=3+r()*9;blob(g,px,py,rr,rr*.6,shadeC(b.ground[1],-.12-r()*.1),0);g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.ellipse(px-rr*.2,py-rr*.2,rr*.5,rr*.25,0,0,7);g.fill()}
  g.strokeStyle='rgba(0,0,0,.08)';g.lineWidth=6;for(const yy of[GROUND+30,GROUND+75]){g.beginPath();g.moveTo(0,yy);g.bezierCurveTo(500,yy-14,1000,yy+8,GW,yy-6);g.stroke()}g.restore();
  // edge tufts / flowers / decor
  for(let i=0;i<70;i++){const x=r()*GW,y=GROUND-38+r()*12;tuft(g,x,y,b.grass,10+r()*10)}
  if(b.name==='meadow')for(let i=0;i<40;i++){const x=r()*GW,y=655+r()*40;g.fillStyle=['#ff6a8a','#ffe066','#ffffff','#b48aff'][i%4];g.beginPath();g.arc(x,y,3,0,7);g.fill()}
  if(b.name==='volcano'){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const x=r()*GW,y=GROUND+r()*120;g.strokeStyle='rgba(255,100,30,.8)';g.lineWidth=3;g.beginPath();g.moveTo(x,y);for(let j=0;j<4;j++)g.lineTo(x+(r()-.5)*60+j*14,y+(r()-.5)*20);g.stroke()}g.restore()}
  if(b.name==='snow')for(let i=0;i<20;i++)blob(g,r()*GW,GROUND+r()*130,20+r()*30,6+r()*5,'rgba(255,255,255,.85)',0);
  // foreground grass strip
  g.beginPath();g.moveTo(0,GH);g.lineTo(0,850);for(let x=0;x<=GW;x+=30)g.lineTo(x,846+Math.sin(x*.05)*7+Math.sin(x*.17)*3);g.lineTo(GW,GH);g.closePath();g.fillStyle=vgrad(g,840,GH,b.grass,shadeC(b.grass,-.25));g.fill();olStroke(g,3);
  for(let i=0;i<8;i++){const x=r()*GW;rock(g,x,860+r()*20,14+r()*14,b)}
  // enemy fortress on the right
  const fc=b.name==='volcano'?'#3a2626':b.name==='snow'?'#7a8494':'#5e5050';
  g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(1530,GROUND-8,92,18,0,0,7);g.fill();
  poly(g,[[1460,GROUND-5],[1600,GROUND-5],[1600,GROUND-215],[1460,GROUND-215]],hgrad(g,1460,1600,shadeC(fc,.15),shadeC(fc,-.3)),4);
  g.save();g.beginPath();g.rect(1460,GROUND-215,140,210);g.clip();g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;for(let row=0;row<9;row++){g.beginPath();g.moveTo(1460,GROUND-215+row*24);g.lineTo(1600,GROUND-215+row*24);g.stroke();for(let c=0;c<5;c++){const xx=1460+(c+(row%2)*.5)*32;g.beginPath();g.moveTo(xx,GROUND-215+row*24);g.lineTo(xx,GROUND-191+row*24);g.stroke()}}g.restore();
  for(let k=0;k<5;k++)poly(g,[[1460+k*30,GROUND-215],[1480+k*30,GROUND-215],[1480+k*30,GROUND-240],[1460+k*30,GROUND-240]],fc,3);
  g.beginPath();g.moveTo(1490,GROUND-5);g.lineTo(1490,GROUND-115);g.arc(1530,GROUND-115,40,Math.PI,0);g.lineTo(1570,GROUND-5);g.closePath();g.fillStyle='#120a10';g.fill();olStroke(g,4);
  for(let i=0;i<7;i++)poly(g,[[1494+i*11,GROUND-150+Math.abs(i-3)*6],[1499+i*11,GROUND-135+Math.abs(i-3)*6],[1489+i*11,GROUND-135+Math.abs(i-3)*6]],'#8a8f98',1.5);
  poly(g,[[1472,GROUND-250],[1478,GROUND-290],[1484,GROUND-250]],'#3a2a2a',2);limb(g,1478,GROUND-240,1478,GROUND-300,'#3a2a2a',3);poly(g,[[1478,GROUND-300],[1520,GROUND-290],[1478,GROUND-278]],'#6a1a1a',2.5);
}
function hexA(hex,a){const n=parseInt(hex.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`}
function glowS(g,x,y,r,col){const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
function roundTree(g,x,y,s,c,snow){limb(g,x,y,x,y-s*.8,'#7a4b22',s*.2);const parts=[[0,-1.18,.62,.55,0],[-.38,-.88,.42,.36,.1],[.38,-.92,.42,.36,-.1]];for(const [dx,dy,rx,ry,sh] of parts){g.beginPath();g.ellipse(x+dx*s,y+dy*s,rx*s,ry*s,0,0,7);g.fillStyle=vgrad(g,y+(dy-ry)*s,y+(dy+ry)*s,shadeC(c,.18+sh),shadeC(c,-.22+sh));g.fill();olStroke(g,2.5)}g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.ellipse(x+s*.15,y-s*1.45,s*.22,s*.1,-.3,0,7);g.fill();if(snow){g.fillStyle='#fff';g.beginPath();g.ellipse(x,y-s*1.6,s*.45,s*.15,0,0,7);g.fill()}}
function pine(g,x,y,s,c,snow){limb(g,x,y,x,y-s*.4,'#6a4022',s*.16);for(let i=0;i<3;i++){const yy=y-s*(.35+i*.42),w=s*(.62-i*.14);poly(g,[[x-w,yy],[x+w,yy],[x,yy-s*.62]],hgrad(g,x-w,x+w,shadeC(c,.2),shadeC(c,-.25)),2.5);if(snow){g.fillStyle='#fff';g.beginPath();g.moveTo(x,yy-s*.62);g.lineTo(x-w*.45,yy-s*.3);g.lineTo(x-w*.15,yy-s*.36);g.lineTo(x+w*.2,yy-s*.3);g.lineTo(x+w*.45,yy-s*.32);g.closePath();g.fill()}}}
function cactus(g,x,y,s){const gr=hgrad(g,x-s*.15,x+s*.15,'#4a8a2a','#7ac04a');poly(g,[[x-s*.16,y],[x+s*.16,y],[x+s*.16,y-s*1.4],[x-s*.16,y-s*1.4]],gr,2.5);poly(g,[[x+s*.16,y-s*.7],[x+s*.46,y-s*.7],[x+s*.46,y-s*1.1],[x+s*.3,y-s*1.1],[x+s*.3,y-s*.86],[x+s*.16,y-s*.86]],gr,2.5);g.fillStyle='#ff7ab0';g.beginPath();g.arc(x,y-s*1.42,s*.08,0,7);g.fill()}
function palm(g,x,y,s){g.beginPath();g.moveTo(x-s*.08,y);g.quadraticCurveTo(x+s*.2,y-s*.8,x+s*.1,y-s*1.5);g.lineTo(x+s*.2,y-s*1.5);g.quadraticCurveTo(x+s*.3,y-s*.8,x+s*.08,y);g.closePath();g.fillStyle='#a8743f';g.fill();olStroke(g,2);for(let i=0;i<5;i++){const a=-Math.PI+i*Math.PI/4;g.beginPath();g.moveTo(x+s*.15,y-s*1.5);g.quadraticCurveTo(x+s*.15+Math.cos(a)*s*.5,y-s*1.7+Math.sin(a)*s*.3,x+s*.15+Math.cos(a)*s*.8,y-s*1.4+Math.sin(a)*s*.2);g.quadraticCurveTo(x+s*.15+Math.cos(a)*s*.4,y-s*1.5,x+s*.15,y-s*1.5);g.fillStyle='#5a9a3a';g.fill();olStroke(g,2)}}
function deadTree(g,x,y,s){limb(g,x,y,x,y-s*1.2,'#2a1a1a',s*.16);limb(g,x,y-s*.7,x+s*.4,y-s*1.1,'#2a1a1a',s*.08);limb(g,x,y-s*.9,x-s*.35,y-s*1.3,'#2a1a1a',s*.07)}
function tuft(g,x,y,c,h){g.strokeStyle=shadeC(c,-.2);g.lineWidth=2.5;g.lineCap='round';for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(x+i*3,y);g.quadraticCurveTo(x+i*4,y-h*.6,x+i*6,y-h*(1-Math.abs(i)*.15));g.stroke()}}
function rock(g,x,y,s,b){const c=b.name==='snow'?'#c0c8d4':b.name==='volcano'?'#3a2a2a':'#a09a8a';poly(g,[[x-s,y],[x-s*.7,y-s*.7],[x,y-s],[x+s*.8,y-s*.6],[x+s,y]],hgrad(g,x-s,x+s,shadeC(c,.2),shadeC(c,-.25)),2.5)}
function drawVillage(g,b,vill,r){const n=Math.min(8,2+Math.floor(vill/2));const hc=b.name==='snow'?'#d8c0a0':b.name==='desert'?'#e0c08a':b.name==='volcano'?'#5a4040':b.name==='night'?'#6a5a7a':'#e8d2a8';
  for(let i=0;i<n;i++){const x=40+i*58+(i%2)*12,y=652-(i%3)*8,s=26+(i%3)*4;
    poly(g,[[x-s*.8,y],[x+s*.8,y],[x+s*.8,y-s],[x-s*.8,y-s]],hgrad(g,x-s,x+s,shadeC(hc,.1),shadeC(hc,-.2)),2.5);
    poly(g,[[x-s,y-s],[x+s,y-s],[x,y-s*1.8]],['#c8553d','#8a5a3a','#3d6fc8','#7a4b22'][i%4],2.5);
    g.fillStyle=b.name==='night'?'#ffd88a':'#5a3a20';g.fillRect(x-s*.25,y-s*.6,s*.5,s*.6);g.strokeStyle=OL;g.lineWidth=1.5;g.strokeRect(x-s*.25,y-s*.6,s*.5,s*.6);
    g.fillStyle=b.name==='night'?'#ffd88a':'#a8d8f0';g.fillRect(x+s*.35,y-s*.8,s*.3,s*.25);g.strokeRect(x+s*.35,y-s*.8,s*.3,s*.25);
    g.fillStyle='#7a5a4a';g.fillRect(x+s*.4,y-s*1.75,s*.22,s*.45);g.strokeRect(x+s*.4,y-s*1.75,s*.22,s*.45)}
  if(vill>=6){// windmill
    const x=520,y=650;poly(g,[[x-20,y],[x+20,y],[x+12,y-80],[x-12,y-80]],hgrad(g,x-20,x+20,'#f0e0c0','#b8a080'),2.5);poly(g,[[x-16,y-80],[x+16,y-80],[x,y-100]],'#8a5a3a',2.5)}}
