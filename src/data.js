
/* ================= helpers & i18n ================= */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>{n=Math.floor(n);const u=['','K','M','B','T','Qa','Qi'];let i=0;let v=n;while(Math.abs(v)>=1000&&i<u.length-1){v/=1000;i++}return i?(v>=100?v.toFixed(0):v.toFixed(1))+u[i]:String(n)};
let LANG=(()=>{try{return localStorage.getItem('gc-lang')||'fa'}catch(e){return'fa'}})();
const STR={fa:{
title:'برج‌آوران',sub:'از قلعه دفاع کن · قهرمان‌ها را بچین · بزرگ‌تر شو',play:'ادامه‌ی دفاع',duel:'دوئل دونفره',raid:'جنگ گروهی با غول',back:'بازگشت',
wave:'موج',gold:'سکه',gems:'الماس',castle:'قلعه',hp:'جان',mp:'مانا',boss:'غول',upgrade:'ارتقا',heroes:'قهرمان‌ها',towers:'برج‌ها',village:'دهکده',archers:'کمانداران',settings:'تنظیمات',ach:'دستاوردها',
castleL:'سطح قلعه',castleHp:'جان قلعه',slots:'جای قهرمان',archerN:'تعداد کماندار',archerD:'قدرت کماندار',tapD:'قدرت ضربه‌ی تو',manaMax:'ظرفیت مانا',
buy:'خرید',hire:'استخدام',place:'روی قلعه',remove:'برداشتن',lvl:'سطح',max:'حداکثر',locked:'قفل',unlockAt:'باز در موج',skill:'مهارت',auto:'خودکار',
waveClear:'موج پاک شد!',waveFail:'قلعه سقوط کرد',retry:'تلاش دوباره',bossWave:'موج غول!',next:'موج بعد',speed:'سرعت',pause:'مکث',resume:'ادامه',
offline:'وقتی نبودی',collected:'جمع شد',perWave:'در هر موج',perMin:'در دقیقه',build:'بساز',mine:'معدن طلا',farm:'مزرعه',well:'چاه مانا',forge:'آهنگری',treasury:'خزانه',barracks:'سربازخانه',
d_mine:'طلا در دقیقه، حتی وقتی بازی بسته است.',d_farm:'پاداش پایان هر موج بیشتر.',d_well:'مانا سریع‌تر پر می‌شود.',d_forge:'آسیب همه‌ی قهرمان‌ها بیشتر.',d_treasury:'سقف ساعت‌های تولید آفلاین.',d_barracks:'سربازهای پیاده که از قلعه بیرون می‌آیند.',
ballista:'منجنیق تیر',flame:'برج آتش',frost:'بلور یخ',tesla:'سیم‌پیچ رعد',mortar:'خمپاره',
d_ballista:'تیر سنگین که از چند دشمن رد می‌شود.',d_flame:'آتش روی گروه دشمن‌ها.',d_frost:'دشمن‌های نزدیک را کند می‌کند.',d_tesla:'رعد زنجیره‌ای.',d_mortar:'گلوله‌ی دوربرد با انفجار بزرگ.',
exportSave:'خروجی ذخیره',importSave:'ورود ذخیره',sound:'صدا',music:'موسیقی',lang:'English',reset:'شروع از اول',confirmReset:'همه‌چیز پاک شود؟',saved:'ذخیره شد',importOk:'ذخیره وارد شد',importBad:'فایل معتبر نیست',
autoNext:'رفتن خودکار به موج بعد',tapHint:'روی میدان بزن یا نگه دار تا با تیرکمان قلعه شلیک کنی!',noGold:'سکه کافی نیست',noGems:'الماس کافی نیست',slotFull:'جای خالی روی قلعه نیست',
yourName:'اسم تو',host:'ساختن اتاق',join:'ورود',code:'کد اتاق',share:'این کد را بده به دوستت',copy:'کپی لینک',start:'شروع',waiting:'منتظر بازیکن…',connecting:'در حال اتصال…',p2pFail:'اتصال برقرار نشد',
duelSub:'هر دو همزمان دفاع می‌کنید. با کشتن دشمن نوار حمله پر می‌شود؛ لشکر بفرست سراغ حریف! ۴ دقیقه.',raidSub:'۲ تا ۴ نفر با هم یک غول عظیم را می‌زنید. آسیب همه جمع می‌شود. ۳ دقیقه.',
sendRaid:'لشکر بفرست!',incoming:'حمله‌ی حریف!',opponent:'حریف',youWin:'بردی!',youLose:'باختی',draw:'مساوی',timeLeft:'زمان',raidWin:'غول شکست خورد!',raidLose:'وقت تمام شد',dmgDealt:'آسیب',reward:'جایزه',
claim:'دریافت',hero:'قهرمان',dps:'آسیب/ثانیه',cd:'خنک‌شدن',daily:'هدیه‌ی روزانه',dailyGot:'هدیه‌ی امروز را گرفتی',best:'بهترین موج',rotate:'برای تجربه‌ی بهتر گوشی را افقی بگیر',you:'تو',
},en:{
title:'Tower Rise',sub:'Defend the castle · line up heroes · grow taller',play:'Continue defense',duel:'1v1 Duel',raid:'Co-op Boss Raid',back:'Back',
wave:'Wave',gold:'Gold',gems:'Gems',castle:'Castle',hp:'HP',mp:'MP',boss:'Boss',upgrade:'Upgrade',heroes:'Heroes',towers:'Towers',village:'Village',archers:'Archers',settings:'Settings',ach:'Achievements',
castleL:'Castle level',castleHp:'Castle HP',slots:'Hero slots',archerN:'Archer count',archerD:'Archer power',tapD:'Your tap power',manaMax:'Mana capacity',
buy:'Buy',hire:'Hire',place:'Place',remove:'Remove',lvl:'Lv',max:'Max',locked:'Locked',unlockAt:'Unlocks at wave',skill:'Skill',auto:'Auto',
waveClear:'Wave cleared!',waveFail:'The castle fell',retry:'Retry',bossWave:'Boss wave!',next:'Next wave',speed:'Speed',pause:'Pause',resume:'Resume',
offline:'While you were away',collected:'collected',perWave:'per wave',perMin:'per minute',build:'Build',mine:'Gold mine',farm:'Farm',well:'Mana well',forge:'Forge',treasury:'Treasury',barracks:'Barracks',
d_mine:'Gold per minute, even while closed.',d_farm:'Bigger wave-clear bonus.',d_well:'Faster mana regen.',d_forge:'More damage for every hero.',d_treasury:'More offline hours.',d_barracks:'Foot soldiers march out of the castle.',
ballista:'Ballista',flame:'Flame tower',frost:'Frost crystal',tesla:'Tesla coil',mortar:'Mortar',
d_ballista:'Heavy bolt that pierces several enemies.',d_flame:'Burns groups of enemies.',d_frost:'Slows nearby enemies.',d_tesla:'Chain lightning.',d_mortar:'Long-range shell with a big blast.',
exportSave:'Export save',importSave:'Import save',sound:'Sound',music:'Music',lang:'فارسی',reset:'Start over',confirmReset:'Erase everything?',saved:'Saved',importOk:'Save imported',importBad:'Invalid file',
autoNext:'Auto-start next wave',tapHint:'Tap or hold on the field to fire the castle crossbow!',noGold:'Not enough gold',noGems:'Not enough gems',slotFull:'No free slot on the castle',
yourName:'Your name',host:'Host a room',join:'Join',code:'Room code',share:'Give this code to your friend',copy:'Copy link',start:'Start',waiting:'Waiting for players…',connecting:'Connecting…',p2pFail:'Connection failed',
duelSub:'You both defend at the same time. Kills fill your raid bar; send an army at your rival! 4 minutes.',raidSub:'2–4 players hit one giant boss together. Damage adds up. 3 minutes.',
sendRaid:'Send army!',incoming:'Rival attack!',opponent:'Rival',youWin:'You win!',youLose:'You lose',draw:'Draw',timeLeft:'Time',raidWin:'Boss defeated!',raidLose:'Time is up',dmgDealt:'Damage',reward:'Reward',
claim:'Claim',hero:'Hero',dps:'DPS',cd:'Cooldown',daily:'Daily gift',dailyGot:'You got today\'s gift',best:'Best wave',rotate:'Turn your phone sideways for the best view',you:'you',
}};
const t=k=>(STR[LANG]&&STR[LANG][k])||STR.en[k]||k;
const NUMFA=n=>LANG==='fa'?String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]):String(n);

/* ================= heroes (original characters) ================= */
// atk: arrow|fire|ice|bolt|heal|bomb|pierce|curse|summon|buff|gold|mana|snipe|breath
const HEROES=[
 {id:'arin',r:1,atk:'arrow',dmg:9,rate:.8,cost:0,spec:{body:'#3a8a3a',hat:'feather',hatCol:'#2f6a2a',weapon:'bow',hair:'#c86a2a'},sk:{id:'rain',mp:30,cd:12}},
 {id:'pyra',r:1,atk:'fire',dmg:14,rate:1.6,cost:150,spec:{body:'#d0452f',hat:'wizard',hatCol:'#a8321f',weapon:'staff',orb:'#ff7a2a',hair:'#ffcf5a',longHair:1},sk:{id:'meteor',mp:45,cd:16}},
 {id:'yelda',r:1,atk:'ice',dmg:8,rate:1.2,cost:300,spec:{body:'#4fa8e0',hat:'wizard',hatCol:'#2f78c0',weapon:'staff',orb:'#bff4ff',hair:'#e8f4ff',longHair:1},sk:{id:'freeze',mp:50,cd:20}},
 {id:'mehr',r:1,atk:'heal',dmg:6,rate:1,cost:600,spec:{body:'#f2f2f8',body2:'#e0b030',hat:'halo',weapon:'book',orb:'#e0b030',hair:'#f0d060',longHair:1},sk:{id:'sanct',mp:40,cd:22}},
 {id:'bombo',r:2,atk:'bomb',dmg:22,rate:2,cost:1200,unlock:5,spec:{body:'#6a4a2a',hat:'cap',hatCol:'#c33',weapon:'bomb',beard:'#a0602a'},sk:{id:'bigbomb',mp:50,cd:15}},
 {id:'tondar',r:2,atk:'bolt',dmg:12,rate:1.3,cost:2500,unlock:8,spec:{body:'#3b3b7a',body2:'#ffe066',hat:'wizard',hatCol:'#2a2a5a',weapon:'staff',orb:'#fff38a',beard:'#ddd'},sk:{id:'storm',mp:60,cd:18}},
 {id:'shahin',r:2,atk:'snipe',dmg:55,rate:3,cost:4000,unlock:10,spec:{body:'#4a5a3a',hat:'hood',hatCol:'#3a4a2a',weapon:'bow'},sk:{id:'headshot',mp:40,cd:14}},
 {id:'lyra',r:2,atk:'buff',dmg:5,rate:1,cost:6000,unlock:12,spec:{body:'#c060c0',hat:'feather',hatCol:'#8a3a9a',weapon:'lute',hair:'#7a3a1a',longHair:1},sk:{id:'hymn',mp:45,cd:24}},
 {id:'kage',r:2,atk:'pierce',dmg:10,rate:.5,cost:9000,unlock:15,spec:{body:'#2a2a33',hat:'band',hatCol:'#c33',weapon:'star'},sk:{id:'clones',mp:55,cd:20}},
 {id:'zarin',r:2,atk:'gold',dmg:7,rate:1,cost:12000,unlock:18,spec:{body:'#e0b030',body2:'#8a5a1a',hat:'turban',hatCol:'#3a7a5a',weapon:'coin',beard:'#5a3a1a'},sk:{id:'rush',mp:40,cd:30}},
 {id:'nahid',r:3,atk:'curse',dmg:9,rate:1.1,cost:20000,unlock:22,spec:{body:'#5a2a7a',hat:'wizard',hatCol:'#3a1a5a',weapon:'staff',orb:'#b45aff',hair:'#111',longHair:1},sk:{id:'hex',mp:55,cd:22}},
 {id:'bardia',r:3,atk:'summon',dmg:10,rate:2.5,cost:30000,unlock:26,spec:{body:'#9aa8b6',armor:'#cfd6de',hat:'helm',hatCol:'#aab4c0',weapon:'sword',cape:'#c33'},sk:{id:'charge',mp:60,cd:25}},
 {id:'hakim',r:3,atk:'mana',dmg:8,rate:1.2,cost:45000,unlock:30,spec:{body:'#3a6aa0',hat:'turban',hatCol:'#f0f0f0',weapon:'staff',orb:'#5ad1ff',beard:'#eee'},sk:{id:'surge',mp:10,cd:40}},
 {id:'golbanoo',r:3,atk:'root',dmg:11,rate:1.4,cost:65000,unlock:35,spec:{body:'#5a8a3a',hat:'leaf',weapon:'staff',orb:'#9aff6a',hair:'#3a5a1a',longHair:1},sk:{id:'wrath',mp:60,cd:22}},
 {id:'kerm',r:4,atk:'necro',dmg:12,rate:1.5,cost:100000,unlock:40,spec:{body:'#2a2a2a',body2:'#6a1a1a',hat:'hood',hatCol:'#1a1a1a',weapon:'staff',orb:'#6aff9a',eyes:'hollow',blush:false,skin:'#d8e0e0'},sk:{id:'army',mp:70,cd:28}},
 {id:'azhdar',r:4,atk:'breath',dmg:30,rate:1.8,cost:160000,unlock:50,spec:{body:'#a03a1a',armor:'#e0a040',hat:'horn',hatCol:'#7a2a1a',weapon:'spear',cape:'#ff7a2a'},sk:{id:'dragon',mp:80,cd:30}},
];
const HERO_STR={fa:{arin:['آرین','کماندار'],pyra:['پیرا','جادوگر آتش'],yelda:['یلدا','جادوگر یخ'],mehr:['خواهر مهر','شفادهنده'],bombo:['بمبو','بمب‌انداز'],tondar:['تندر','استاد رعد'],shahin:['شاهین','تک‌تیرانداز'],lyra:['لیرا','نوازنده‌ی جنگ'],kage:['کاگه','نینجا'],zarin:['زرین','بازرگان'],nahid:['ناهید','ساحره'],bardia:['بردیا','فرمانده‌ی شوالیه‌ها'],hakim:['حکیم','فرزانه‌ی مانا'],golbanoo:['گلبانو','نگهبان جنگل'],kerm:['کِرم','احضارگر مردگان'],azhdar:['اژدرسوار','رام‌کننده‌ی اژدها']},
 en:{arin:['Arin','Archer'],pyra:['Pyra','Fire mage'],yelda:['Yelda','Ice mage'],mehr:['Sister Mehr','Healer'],bombo:['Bombo','Bomber'],tondar:['Tondar','Thunder master'],shahin:['Shahin','Sniper'],lyra:['Lyra','War bard'],kage:['Kage','Ninja'],zarin:['Zarin','Merchant'],nahid:['Nahid','Witch'],bardia:['Bardia','Knight commander'],hakim:['Hakim','Mana sage'],golbanoo:['Golbanoo','Forest warden'],kerm:['Kerm','Necromancer'],azhdar:['Azhdar','Dragon rider']}};
const SKILL_STR={fa:{rain:['باران تیر','ده‌ها تیر روی میدان'],meteor:['شهاب‌سنگ','انفجار بزرگ آتش'],freeze:['کولاک','همه منجمد می‌شوند'],sanct:['پناهگاه مقدس','۳۰٪ جان قلعه + سپر'],bigbomb:['بمب غول','انفجار خیلی بزرگ'],storm:['طوفان رعد','رعد پشت رعد'],headshot:['تیر خلاص','دشمن‌های ضعیف یک‌ضربه'],hymn:['سرود نبرد','سرعت حمله‌ی همه ×۲'],clones:['سایه‌ها','سه برابر ستاره‌ی پرتابی'],rush:['تب طلا','سکه‌ی کشته‌ها ×۳'],hex:['نفرین','دشمن‌ها ۶۰٪ آسیب بیشتر می‌خورند'],charge:['یورش','شوالیه‌ها هجوم می‌برند'],surge:['موج مانا','مانا پر می‌شود'],wrath:['خشم طبیعت','ریشه‌ها همه را می‌گیرند'],army:['لشکر مردگان','اسکلت‌های متحد'],dragon:['پرواز اژدها','آتش سراسری']},
 en:{rain:['Arrow rain','Dozens of arrows across the field'],meteor:['Meteor','Huge fire blast'],freeze:['Blizzard','Freezes everything'],sanct:['Sanctuary','30% castle HP + shield'],bigbomb:['Mega bomb','Enormous blast'],storm:['Thunderstorm','Strike after strike'],headshot:['Headshot','One-shots weakened foes'],hymn:['Battle hymn','Everyone attacks 2× faster'],clones:['Shadows','Triple shuriken volleys'],rush:['Gold fever','Kills give 3× gold'],hex:['Hex','Enemies take 60% more damage'],charge:['Charge','Knights rush out'],surge:['Mana surge','Refills mana'],wrath:['Nature\'s wrath','Roots grab everyone'],army:['Army of the dead','Allied skeletons rise'],dragon:['Dragon flight','Fire across the field']}};
const RARITY=['','#6cb8ff','#5fe0a0','#c18bff','#ffcf3f'];

/* ================= enemies ================= */
const EN={
 grunt:{hp:30,spd:55,dmg:6,gold:3,sz:36},runner:{hp:20,spd:115,dmg:4,gold:3,sz:32},shield:{hp:70,spd:42,dmg:8,gold:5,sz:38,armor:.5},
 archer:{hp:24,spd:55,dmg:5,gold:4,sz:34,range:560},skeleton:{hp:28,spd:65,dmg:6,gold:3,sz:36},healer:{hp:36,spd:48,dmg:3,gold:6,sz:34,range:520,heal:1},
 brute:{hp:240,spd:34,dmg:22,gold:16,sz:38},bat:{hp:22,spd:95,dmg:5,gold:4,sz:30,fly:1},slime:{hp:60,spd:45,dmg:6,gold:4,sz:38,split:1},
 ghost:{hp:40,spd:60,dmg:7,gold:6,sz:36,phase:1},catapult:{hp:90,spd:30,dmg:28,gold:12,sz:40,range:780,siege:1},golem:{hp:520,spd:26,dmg:40,gold:30,sz:40,armor:.35},
};
const BOSSES=[{id:'ogre',hp:1600,spd:28,dmg:80,sz:40},{id:'dragon',hp:1400,spd:40,dmg:60,sz:40,fly:1},{id:'lich',hp:1500,spd:30,dmg:70,sz:40,summon:1},{id:'titanSlime',hp:2200,spd:24,dmg:90,sz:40,split:1}];
const BOSS_STR={fa:{ogre:'شاه غول',dragon:'اژدهای استخوانی',lich:'لیچ',titanSlime:'ژله‌ی تایتان'},en:{ogre:'Ogre King',dragon:'Bone Dragon',lich:'Lich',titanSlime:'Titan Slime'}};
const TOWERS={ballista:{cost:400,dmg:40,rate:2.2,unlock:3},flame:{cost:900,dmg:12,rate:.9,unlock:6},frost:{cost:1500,dmg:4,rate:1.2,unlock:9},tesla:{cost:3000,dmg:22,rate:1.6,unlock:14},mortar:{cost:6000,dmg:70,rate:3.5,unlock:20}};
const PADS=[480,595,710];
const VILLAGE={mine:{cost:250,k:1.45},farm:{cost:400,k:1.5},well:{cost:600,k:1.55},forge:{cost:1000,k:1.6},treasury:{cost:1500,k:1.9,max:10},barracks:{cost:2000,k:1.6}};
const ACH=[{id:'w10',k:'wave',n:10,g:20},{id:'w25',k:'wave',n:25,g:40},{id:'w50',k:'wave',n:50,g:80},{id:'w100',k:'wave',n:100,g:150},{id:'k500',k:'kills',n:500,g:20},{id:'k5000',k:'kills',n:5000,g:60},
 {id:'b5',k:'bosses',n:5,g:40},{id:'h6',k:'heroes',n:6,g:30},{id:'h12',k:'heroes',n:12,g:80},{id:'c20',k:'castle',n:20,g:40},{id:'duel',k:'duelWins',n:1,g:50},{id:'raid',k:'raidWins',n:1,g:50}];
const ACH_STR={fa:{wave:n=>`به موج ${n} برس`,kills:n=>`${n} دشمن بکش`,bosses:n=>`${n} غول را شکست بده`,heroes:n=>`${n} قهرمان داشته باش`,castle:n=>`قلعه سطح ${n}`,duelWins:()=>'یک دوئل ببر',raidWins:()=>'یک جنگ گروهی ببر'},
 en:{wave:n=>`Reach wave ${n}`,kills:n=>`Defeat ${n} enemies`,bosses:n=>`Beat ${n} bosses`,heroes:n=>`Own ${n} heroes`,castle:n=>`Castle level ${n}`,duelWins:()=>'Win a duel',raidWins:()=>'Win a boss raid'}};
