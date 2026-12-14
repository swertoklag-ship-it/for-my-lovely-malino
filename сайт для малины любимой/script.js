const NS = 'http://' + 'www.w3.org' + '/2000/svg';
function el(t,a,p){const n=document.createElementNS(NS,t);for(const k in a)n.setAttribute(k,a[k]);if(p)p.appendChild(n);return n}

function renderAllGraphics(){
  const bBack=document.getElementById('btn-back');
  const sBack=el('svg',{width:24,height:24,viewBox:'0 0 24 24',fill:'none'},bBack);
  el('path',{d:'M15 5L8 12L15 19',stroke:'#c94b78','stroke-width':'3.2','stroke-linecap':'round','stroke-linejoin':'round'},sBack);

  const bMus=document.getElementById('btn-music');
  const sMus=el('svg',{width:28,height:28,viewBox:'0 0 32 32',fill:'none'},bMus);
  el('ellipse',{cx:11,cy:23,rx:5.5,ry:4.2,transform:'rotate(-15 11 23)',fill:'#ff8fb5',stroke:'#c94b78','stroke-width':'2.2','stroke-dasharray':'3 1.5'},sMus);
  el('path',{d:'M15.5 22V8L25 6V19',stroke:'#c94b78','stroke-width':'2.8','stroke-linecap':'round','stroke-linejoin':'round'},sMus);
  el('path',{d:'M15.5 12L25 10',stroke:'#ff8fb5','stroke-width':'2.5','stroke-linecap':'round'},sMus);
  el('ellipse',{cx:21,cy:20,rx:5,ry:3.8,transform:'rotate(-15 21 20)',fill:'#ff8fb5',stroke:'#c94b78','stroke-width':'2.2','stroke-dasharray':'3 1.5'},sMus);
  el('line',{id:'note-slash',x1:5,y1:27,x2:27,y2:5,stroke:'#b8325a','stroke-width':'3.2','stroke-linecap':'round'},sMus);

  document.querySelectorAll('.arrow-right-slot').forEach(sp=>{
    const s=el('svg',{width:22,height:22,viewBox:'0 0 24 24',fill:'none'},sp);
    el('path',{d:'M5 12H19M19 12L13 6M19 12L13 18',stroke:'#b5476e','stroke-width':'3','stroke-linecap':'round','stroke-linejoin':'round'},s);
  });
  document.querySelectorAll('.arrow-right-white').forEach(sp=>{
    const s=el('svg',{width:20,height:20,viewBox:'0 0 24 24',fill:'none'},sp);
    el('path',{d:'M5 12H19M19 12L13 6M19 12L13 18',stroke:'#ffffff','stroke-width':'3','stroke-linecap':'round','stroke-linejoin':'round'},s);
  });

  const p1=el('svg',{width:210,height:175,viewBox:'0 0 220 185',fill:'none'},document.getElementById('pusheen-1'));
  el('path',{d:'M40 132C18 135 12 120 24 112C34 105 46 115 48 122',fill:'#b8aeb0',stroke:'#6e6366','stroke-width':'3.5','stroke-linecap':'round'},p1);
  el('path',{d:'M23 116C26 119 28 123 26 127M32 112C35 116 36 121 34 125',stroke:'#6e6366','stroke-width':'3','stroke-linecap':'round'},p1);
  el('path',{d:'M45 140C42 110 50 62 72 48L78 24L98 40C108 38 122 38 132 40L152 24L158 48C180 62 188 110 185 140C183 158 162 164 115 164C68 164 47 158 45 140Z',fill:'#c7bec0',stroke:'#6e6366','stroke-width':'3.8','stroke-linejoin':'round'},p1);
  el('path',{d:'M105 40V52M115 39V54M125 40V52M174 88H184M176 99H186',stroke:'#7d7275','stroke-width':'3.5','stroke-linecap':'round'},p1);
  const eo=el('g',{id:'p1-eyes-open'},p1);
  el('circle',{cx:94,cy:74,r:4.8,fill:'#4f4548'},eo);
  el('circle',{cx:136,cy:74,r:4.8,fill:'#4f4548'},eo);
  const ec=el('g',{id:'p1-eyes-closed',style:'display:none'},p1);
  el('path',{d:'M88 74C91 70 97 70 100 74M130 74C133 70 139 70 142 74',stroke:'#4f4548','stroke-width':'3.2','stroke-linecap':'round'},ec);
  el('ellipse',{cx:83,cy:83,rx:7.5,ry:4.5,fill:'#ff9ebb',opacity:'.8'},p1);
  el('ellipse',{cx:147,cy:83,rx:7.5,ry:4.5,fill:'#ff9ebb',opacity:'.8'},p1);
  el('path',{d:'M108 77C108 81 112 83 115 79C118 83 122 81 122 77',stroke:'#4f4548','stroke-width':'3','stroke-linecap':'round','stroke-linejoin':'round'},p1);
  el('path',{d:'M54 68L36 65M53 77L35 80M176 68L194 65M177 77L195 80',stroke:'#6e6366','stroke-width':'3','stroke-linecap':'round'},p1);
  el('path',{d:'M84 114C84 123 96 123 96 114M134 114C134 123 146 123 146 114',stroke:'#6e6366','stroke-width':'3.2','stroke-linecap':'round'},p1);
  el('path',{d:'M74 162C74 169 86 169 86 162M144 162C144 169 156 169 156 162',stroke:'#6e6366','stroke-width':'3.5','stroke-linecap':'round'},p1);

  const p3=el('svg',{width:215,height:165,viewBox:'0 0 230 175',fill:'none'},document.getElementById('pusheen-3'));
  el('rect',{x:62,y:12,width:106,height:54,rx:12,fill:'#ffe6f0',stroke:'#d97b9b','stroke-width':'3.5'},p3);
  el('path',{d:'M108 32L123 39L108 46V32Z',fill:'#ff7aa8'},p3);
  el('rect',{x:42,y:62,width:146,height:92,rx:28,fill:'#ff9ebb',stroke:'#c94b78','stroke-width':'3.8'},p3);
  el('rect',{x:28,y:92,width:28,height:62,rx:14,fill:'#ffb5ce',stroke:'#c94b78','stroke-width':'3.5'},p3);
  el('rect',{x:174,y:92,width:28,height:62,rx:14,fill:'#ffb5ce',stroke:'#c94b78','stroke-width':'3.5'},p3);
  el('path',{d:'M68 136C66 112 72 78 88 68L93 50L107 62C113 61 119 61 125 62L139 50L144 68C160 78 166 112 164 136C162 148 148 152 116 152C84 152 70 148 68 136Z',fill:'#c7bec0',stroke:'#6e6366','stroke-width':'3.5','stroke-linejoin':'round'},p3);
  el('path',{d:'M97 86C100 82 105 82 108 86M124 86C127 82 132 82 135 86',stroke:'#4f4548','stroke-width':'3','stroke-linecap':'round'},p3);
  el('ellipse',{cx:92,cy:93,rx:6,ry:3.5,fill:'#ff8fb5'},p3);
  el('ellipse',{cx:140,cy:93,rx:6,ry:3.5,fill:'#ff8fb5'},p3);
  el('path',{d:'M111 89C111 92 114 94 116 91C118 94 121 92 121 89',stroke:'#4f4548','stroke-width':'2.6','stroke-linecap':'round'},p3);
  el('polygon',{points:'102,118 130,118 126,144 106,144',fill:'#fff',stroke:'#d94e7f','stroke-width':'2.5'},p3);
  el('path',{d:'M111 118L112 144M121 118L120 144',stroke:'#ff7aa8','stroke-width':'3'},p3);
  el('circle',{cx:107,cy:114,r:5,fill:'#fff5ba',stroke:'#d4a338','stroke-width':'2'},p3);
  el('circle',{cx:116,cy:112,r:5.5,fill:'#fff9d6',stroke:'#d4a338','stroke-width':'2'},p3);
  el('circle',{cx:125,cy:114,r:5,fill:'#ffeda3',stroke:'#d4a338','stroke-width':'2'},p3);
  el('path',{d:'M94 114C94 121 103 121 103 114M129 114C129 121 138 121 138 114',stroke:'#6e6366','stroke-width':'3','stroke-linecap':'round'},p3);

  const hp=el('svg',{width:265,height:190,viewBox:'0 0 275 195',fill:'none'},document.getElementById('hug-pair'));
  el('path',{d:'M138 36C138 36 125 25 125 17C125 12 129 9 133 9C135.5 9 137.2 10.5 138 12.2C138.8 10.5 140.5 9 143 9C147 9 151 12 151 17C151 25 138 36 138 36Z',fill:'#ff6b9d',stroke:'#c94b78','stroke-width':'2.2'},hp);
  const gA=el('g',{id:'char-akki',style:'transition:transform .28s ease'},hp);
  el('path',{d:'M68 58C64 30 74 22 80 22C86 22 90 32 88 56M94 56C94 30 104 22 110 22C116 22 118 34 112 58',fill:'#fff',stroke:'#8a797e','stroke-width':'3.5','stroke-linecap':'round'},gA);
  el('path',{d:'M75 52C74 37 78 32 80 32C82 32 84 37 83 52M101 52C101 37 105 32 107 32C109 32 110 37 108 52',fill:'#ffc2d6'},gA);
  el('path',{d:'M46 132C44 92 60 54 92 54C122 54 136 90 134 132C132 156 116 164 90 164C64 164 48 156 46 132Z',fill:'#fff',stroke:'#8a797e','stroke-width':'3.8'},gA);
  el('path',{d:'M74 82C77 78 82 78 85 82M101 82C104 78 109 78 112 82',stroke:'#594a4e','stroke-width':'3','stroke-linecap':'round'},gA);
  el('ellipse',{cx:69,cy:89,rx:6.5,ry:4,fill:'#ff9ebb'},gA);
  el('ellipse',{cx:115,cy:89,rx:6.5,ry:4,fill:'#ff9ebb'},gA);
  el('path',{d:'M89 85C89 88 92 90 94 87C96 90 99 88 99 85',stroke:'#594a4e','stroke-width':'2.6','stroke-linecap':'round'},gA);
  const tA=el('text',{x:86,y:132,'text-anchor':'middle',fill:'#c94b78','font-family':'Nunito,sans-serif','font-weight':'900','font-size':'16'},gA);
  tA.textContent='akki';
  el('path',{d:'M116 105C132 103 146 108 146 116C146 124 130 125 116 121',fill:'#fff',stroke:'#8a797e','stroke-width':'3.5','stroke-linecap':'round'},gA);

  const gM=el('g',{id:'char-malina',style:'transition:transform .28s ease'},hp);
  el('path',{d:'M225 138C242 140 248 128 238 120C230 114 220 122 218 128',fill:'#b8aeb0',stroke:'#6e6366','stroke-width':'3.5','stroke-linecap':'round'},gM);
  el('path',{d:'M132 134C130 94 144 56 172 48L178 28L194 42C202 41 210 42 216 45L230 30L234 52C248 68 250 104 246 134C244 156 226 164 190 164C154 164 134 156 132 134Z',fill:'#c7bec0',stroke:'#6e6366','stroke-width':'3.8','stroke-linejoin':'round'},gM);
  el('path',{d:'M196 42V52M204 42V54M212 44V53',stroke:'#7d7275','stroke-width':'3','stroke-linecap':'round'},gM);
  el('path',{d:'M166 82C169 78 174 78 177 82M195 82C198 78 203 78 206 82',stroke:'#4f4548','stroke-width':'3','stroke-linecap':'round'},gM);
  el('ellipse',{cx:160,cy:89,rx:6.5,ry:4,fill:'#ff9ebb'},gM);
  el('ellipse',{cx:212,cy:89,rx:6.5,ry:4,fill:'#ff9ebb'},gM);
  el('path',{d:'M181 85C181 88 184 90 186 87C188 90 191 88 191 85',stroke:'#4f4548','stroke-width':'2.6','stroke-linecap':'round'},gM);
  const tM=el('text',{x:192,y:136,'text-anchor':'middle',fill:'#fff7fa',stroke:'#7d3851','stroke-width':'.8','font-family':'Nunito,sans-serif','font-weight':'900','font-size':'16'},gM);
  tM.textContent='malina';
  el('path',{d:'M148 110C132 108 118 113 118 121C118 129 134 129 148 125',fill:'#c7bec0',stroke:'#6e6366','stroke-width':'3.5','stroke-linecap':'round'},gM);

  const rb=el('svg',{width:44,height:44,viewBox:'0 0 44 44',fill:'none'},document.getElementById('red-yarn-ball'));
  el('circle',{cx:22,cy:22,r:19,fill:'#e63946',stroke:'#9e1c28','stroke-width':'2.5'},rb);
  el('path',{d:'M9 15C18 9 28 11 36 19M16 6C11 16 11 28 17 38',stroke:'#ff8fa3','stroke-width':'2.2','stroke-linecap':'round'},rb);
  el('path',{d:'M7 24C17 18 28 20 37 28M27 6C32 16 32 28 26 38',stroke:'#9e1c28','stroke-width':'2.2','stroke-linecap':'round'},rb);
}
renderAllGraphics();

let currentScreen=1,selectedPlatform='Rave',ticketDataUrl='',ticketBlob=null;
const p1Phrases=['Мур-мяу! Ты самая лучшая ♥','Обнимаю тебя крепко-крепко!','Ты делаешь этот мир теплее ♥','Улыбнись, тебе очень идёт!','Люблю, когда ты рядом ♥'];
let p1Idx=0;
const p3Phrases=['Хрум-хрум! Попкорн уже готов!','Будет самый уютный вечер ♥','Жду не дождусь просмотра с тобой!','Самый лучший фильм — тот, что с тобой ♥'];
let p3Idx=0;
const hugPhrases=['Обнимашки для akki и malina ♥','Вместе тепло в любую погоду!','Самые крепкие объятия на свете ♥','Счастье — это просто быть с тобой!'];
let hugIdx=0;

function initFallingYarns(){
  const c=document.getElementById('yarn-bg'),cols=['#ff9ebb','#ffc2d6','#ffffff','#f78fb3','#ffd6e5'];
  for(let i=0;i<14;i++){
    const d=document.createElement('div');
    d.className='falling-yarn';
const s=24+Math.random()*20;
d.style.left=(Math.random()*96)+'%';
d.style.animationDuration=(11+Math.random()*10)+'s';
d.style.animationDelay=(-Math.random()*15)+'s';
const col=cols[i%cols.length],sv=el('svg',{width:s,height:s,viewBox:'0 0 40 40',fill:'none'},d);
el('circle',{cx:20,cy:20,r:15,fill:col,stroke:'#d97b9b','stroke-width':'2'},sv);
el('path',{d:'M10 14C17 10 25 11 31 18M9 22C17 17 25 19 32 25M16 7C12 15 12 25 17 33',stroke:'#d97b9b','stroke-width':'1.8','stroke-linecap':'round'},sv);
c.appendChild(d);
}
}
initFallingYarns();
function spawnParticles(x,y,pop=false){
const n=pop?9:6;
for(let i=0;i<n;i++){
const d=document.createElement('div');
d.className='particle';
const a = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.5, dist = 45 + Math.random() * 55;
d.style.left=x+'px';
d.style.top=y+'px';
d.style.setProperty('--dx',(Math.cos(a)*dist)+'px');
d.style.setProperty('--dy',(Math.sin(a)*dist-45)+'px');
d.style.setProperty('--rot',(Math.random()*90-45)+'deg');
const sv=el('svg',{width:20,height:20,viewBox:'0 0 24 24',fill:'none'},d);
if(pop&&i%2===1){
el('circle',{cx:10,cy:10,r:5,fill:'#fff5ba',stroke:'#d4a338','stroke-width':'1.8'},sv);
el('circle',{cx:15,cy:11,r:4.5,fill:'#fff9d6',stroke:'#d4a338','stroke-width':'1.8'},sv);
el('circle',{cx:12,cy:15,r:4.5,fill:'#ffeda3',stroke:'#d4a338','stroke-width':'1.8'},sv);
}else{
el('path',{d:'M12 21C12 21 3 14.5 3 8.5C3 5.5 5.5 3 8.5 3C10.2 3 11.5 3.8 12 5C12.5 3.8 13.8 3 15.5 3C18.5 3 21 5.5 21 8.5C21 14.5 12 21 12 21Z',fill:'#ff6b9d',stroke:'#c94b78','stroke-width':'1.8'},sv);
}
document.body.appendChild(d);
setTimeout(()=>d.remove(),1150);
}
}
function tapPusheen1(e){
const b=document.getElementById('pusheen-1'),o=document.getElementById('p1-eyes-open'),c=document.getElementById('p1-eyes-closed'),s=document.getElementById('speech-1');
b.classList.add('pusheen-squish');
o.style.display='none';
c.style.display='block';
s.textContent=p1Phrases[p1Idx%p1Phrases.length];
p1Idx++;
const r=b.getBoundingClientRect();
spawnParticles(e.clientX||(r.left+r.width/2),e.clientY||(r.top+r.height/2),false);
setTimeout(()=>{b.classList.remove('pusheen-squish');o.style.display='block';c.style.display='none'},260);
}
function dodgeNo(e){
if(e)e.preventDefault();
const b=document.getElementById('btn-no');
b.style.transform = 'translate(' + ((Math.random() * 2 - 1) * 105) + 'px,' + ((Math.random() * 2 - 1) * 55) + 'px)'
}
function showMovieForm(){
document.getElementById('choice-buttons').style.display='none';
document.getElementById('movie-form').style.display='block';
const d=document.getElementById('inp-date');
if(!d.value)d.value=new Date().toISOString().split('T')[0];
}
function selectPlatform(el,val){
selectedPlatform=val;
document.querySelectorAll('.platform-chip').forEach(c=>c.classList.remove('selected'));
el.classList.add('selected');
}
function formatRuDate(iso){
if(!iso)return'Ближайший уютный вечер';
const p=iso.split('-');
return p.length === 3 ? (p[2] + '.' + p[1] + '.' + p[0]) : iso;
}
function submitMovie(){
document.getElementById('t-genre').textContent=document.getElementById('inp-genre').value.trim()||'Любой уютный жанр';
document.getElementById('t-title').textContent=document.getElementById('inp-title').value.trim()||'Фильм на наш вкус';
document.getElementById('t-date').textContent=formatRuDate(document.getElementById('inp-date').value);
document.getElementById('t-platform').textContent=selectedPlatform;
navigateTo(3,'forward');
}
function tapPusheen3(e){
const b=document.getElementById('pusheen-3'),s=document.getElementById('speech-3');
b.classList.add('pusheen-jump');
s.textContent=p3Phrases[p3Idx%p3Phrases.length];
p3Idx++;
const r=b.getBoundingClientRect();
spawnParticles(e.clientX||(r.left+r.width/2),e.clientY||(r.top+r.height/2),true);
setTimeout(()=>b.classList.remove('pusheen-jump'),260);
}
function tapHugPair(e){
const a=document.getElementById('char-akki'),m=document.getElementById('char-malina'),s=document.getElementById('speech-4');
a.style.transform='translateX(7px) scale(1.03)';
m.style.transform='translateX(-7px) scale(1.03)';
s.textContent=hugPhrases[hugIdx%hugPhrases.length];
hugIdx++;
const r=document.getElementById('hug-pair').getBoundingClientRect();
spawnParticles(e.clientX||(r.left+r.width/2),e.clientY||(r.top+r.height/2),false);
setTimeout(()=>{a.style.transform='translateX(0) scale(1)';m.style.transform='translateX(0) scale(1)'},300);
}
let isTransitioning=false;
function navigateTo(target,dir='forward'){
if(isTransitioning||target===currentScreen)return;
isTransitioning=true;
const ball=document.getElementById('red-yarn-ball'),th=document.getElementById('red-thread'),vw=window.innerWidth;
ball.style.transition='none';
th.style.transition='none';
if(dir==='forward'){
ball.style.left='-50px';ball.style.transform='rotate(0deg)';th.style.left='0px';th.style.right='auto';th.style.width='0px';
}else{
ball.style.left=(vw+10)+'px';ball.style.transform='rotate(720deg)';th.style.left='auto';th.style.right='0px';th.style.width='0px';
}
requestAnimationFrame(()=>{requestAnimationFrame(()=>{
ball.style.transition='left .72s cubic-bezier(.4,0,.2,1),transform .72s linear';
th.style.transition='width .72s cubic-bezier(.4,0,.2,1)';
if(dir==='forward'){ball.style.left=(vw+10)+'px';ball.style.transform='rotate(720deg)';th.style.width=vw+'px'}
else{ball.style.left='-50px';ball.style.transform='rotate(0deg)';th.style.width=vw+'px'}
})});
setTimeout(()=>{
document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
document.getElementById('screen-'+target).classList.add('active');
currentScreen=target;
const bb=document.getElementById('btn-back');
currentScreen>1?bb.classList.remove('hidden-btn'):bb.classList.add('hidden-btn');
window.scrollTo({top:0,behavior:'smooth'});
},340);
setTimeout(()=>{
th.style.transition='opacity .25s ease';
th.style.opacity='0';
setTimeout(()=>{th.style.width='0px';th.style.opacity='1';isTransitioning=false},260);
},740);
}
function goBack(){if(currentScreen>1)navigateTo(currentScreen-1,'back')}
let audioCtx=null,isPlayingMusic=false,musicTimer=null,noteStep=0;
const melodySequence=[{f:523.25,b:261.63,d:.65},{f:659.25,b:329.63,d:.65},{f:783.99,b:392.00,d:.90},{f:659.25,b:329.63,d:.65},{f:698.46,b:293.66,d:.65},{f:587.33,b:349.23,d:.65},{f:659.25,b:261.63,d:1.10},{f:587.33,b:246.94,d:.65},{f:523.25,b:220.00,d:.65},{f:587.33,b:293.66,d:.90},{f:659.25,b:329.63,d:.65},{f:523.25,b:261.63,d:1.25}];
function playSoftEnsemble(ff,bf,dur){
if(!audioCtx||!isPlayingMusic)return;
const now=audioCtx.currentTime,fo=audioCtx.createOscillator(),fg=audioCtx.createGain();
fo.type='sine';fo.frequency.setValueAtTime(ff,now);
fg.gain.setValueAtTime(.0001,now);fg.gain.exponentialRampToValueAtTime(.075,now+.14);fg.gain.exponentialRampToValueAtTime(.0001,now+dur+.25);
fo.connect(fg);fg.connect(audioCtx.destination);fo.start(now);fo.stop(now+dur+.3);
const po=audioCtx.createOscillator(),pf=audioCtx.createBiquadFilter(),pg=audioCtx.createGain();
po.type='triangle';po.frequency.setValueAtTime(bf,now);pf.type='lowpass';pf.frequency.setValueAtTime(680,now);
pg.gain.setValueAtTime(.0001,now);pg.gain.exponentialRampToValueAtTime(.055,now+.18);pg.gain.exponentialRampToValueAtTime(.0001,now+dur+.45);
po.connect(pf);pf.connect(pg);pg.connect(audioCtx.destination);po.start(now);po.stop(now+dur+.5);
}
function scheduleNextNote(){if(!isPlayingMusic)return;const it=melodySequence[noteStep%melodySequence.length];playSoftEnsemble(it.f,it.b,it.d);noteStep++;musicTimer=setTimeout(scheduleNextNote,it.d*1000)}
function toggleMusic(){
const sl=document.getElementById('note-slash');
if(!isPlayingMusic){
if(!audioCtx){const AC=window.AudioContext||window.webkitAudioContext;audioCtx=new AC()}
if(audioCtx.state==='suspended')audioCtx.resume();
isPlayingMusic=true;sl.style.display='none';scheduleNextNote();
}else{isPlayingMusic=false;sl.style.display='block';clearTimeout(musicTimer)}
}
function buildTicketImage(cb){
const title=document.getElementById('t-title').textContent,genre=document.getElementById('t-genre').textContent,date=document.getElementById('t-date').textContent,plat=document.getElementById('t-platform').textContent;
const c=document.createElement('canvas');c.width=720;c.height=460;const ctx=c.getContext('2d');
  ctx.fillStyle='#ffdce8';ctx.fillRect(0,0,720,460);
  ctx.fillStyle='#fff9fc';ctx.beginPath();ctx.roundRect(36,36,648,388,32);ctx.fill();
  ctx.strokeStyle='#e382a3';ctx.lineWidth=5;ctx.setLineDash([12,8]);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle='#c94b78';ctx.font='bold 30px sans-serif';ctx.textAlign='center';ctx.fillText('♥ ПРИГЛАСИТЕЛЬНЫЙ НА ДВОИХ ♥',360,96);
  ctx.strokeStyle='#f2b8cc';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(76,118);ctx.lineTo(644,118);ctx.stroke();
  const rows=[['Фильм:',title],['Жанр:',genre],['Дата:',date],['Где смотрим:',plat]];
  let y=168;ctx.textAlign='left';
  rows.forEach(([l,v])=>{
    ctx.fillStyle='#9e5870';ctx.font='bold 24px sans-serif';ctx.fillText(l,76,y);
    ctx.fillStyle='#5e293c';const words=v.split(' ');let line='',ly=y;
    for(let n=0;n<words.length;n++){
      const tl=line+words[n]+' ';
      if(ctx.measureText(tl).width>370&&n>0){ctx.fillText(line.trim(),275,ly);line=words[n]+' ';ly+=30}else{line=tl}
    }
    ctx.fillText(line.trim(),275,ly);y=ly+46;
  });
  ctx.fillStyle='#d6688e';ctx.font='bold 22px sans-serif';ctx.textAlign='center';ctx.fillText('akki & malina • Уютный вечер вместе ♥',360,396);
  ticketDataUrl=c.toDataURL('image/png');
  c.toBlob(b=>{ticketBlob=b;cb()},'image/png');
}

function getInviteText() {
  return 'Ура! Пойдём смотреть фильм вместе ♥\n🎬 Фильм: ' + document.getElementById('t-title').textContent + '\n✨ Жанр: ' + document.getElementById('t-genre').textContent + '\n📅 Дата: ' + document.getElementById('t-date').textContent + '\n📱 Где смотрим: ' + document.getElementById('t-platform').textContent;
}
function shareTicket(){buildTicketImage(()=>{document.getElementById('generated-ticket-img').src=ticketDataUrl;document.getElementById('ticket-modal').classList.add('open');triggerNativeShare()})}
async function triggerNativeShare(){
  const text=getInviteText();
  try{
    if(ticketBlob&&navigator.canShare&&navigator.share){
      const f=new File([ticketBlob],'invite-ticket.png',{type:'image/png'});
      if(navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Пригласительный на киновечер ♥',text});return}
    }
    if(navigator.share)await navigator.share({title:'Пригласительный на киновечер ♥',text});
  }catch(e){}
}

function copyInviteText(){
  const t=getInviteText();
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(()=>alert('Текст приглашения скопирован! Просто вставь его в чат ♥')).catch(()=>fallbackCopy(t));
  else fallbackCopy(t);
}

function fallbackCopy(t){const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();alert('Текст приглашения скопирован! Просто вставь его в чат ♥')}

function closeModal(e){if(e.target.id==='ticket-modal')document.getElementById('ticket-modal').classList.remove('open')}
