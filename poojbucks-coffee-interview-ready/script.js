const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const cup=$('#introCup'),intro=$('#intro'),site=$('#site'),progress=$('.pour-progress'),note=$('#holdNote');let introTimer,elapsed=0;
function chocolateBurst(){for(let i=0;i<34;i++){let dot=document.createElement('i'),a=Math.random()*Math.PI*2,d=70+Math.random()*270;dot.style.setProperty('--x',Math.cos(a)*d+'px');dot.style.setProperty('--y',Math.sin(a)*d+'px');$('#explosion').append(dot);setTimeout(()=>dot.remove(),800)}intro.classList.add('done');site.classList.add('show');site.setAttribute('aria-hidden','false')}
function introStart(){let start=Date.now();introTimer=setInterval(()=>{elapsed=Math.min(100,(Date.now()-start)/12);progress.style.height=elapsed+'%';note.textContent=elapsed<90?'melting the chocolate...':'almost there...';if(elapsed===100){clearInterval(introTimer);chocolateBurst()}},16)}function introStop(){clearInterval(introTimer);if(elapsed<100){progress.style.height='0';note.textContent='press & hold for a chocolate surprise'}}
['mousedown','touchstart'].forEach(e=>cup.addEventListener(e,introStart));['mouseup','mouseleave','touchend','touchcancel'].forEach(e=>cup.addEventListener(e,introStop));
let selected=100,fill=0,fillTimer,hit100=false,cupBroken=false;const surface=$('#surface'),stream=$('#stream'),pour=$('#pourButton'),order=$('#orderBtn'),cupWrap=$('#cupWrap'),cupShatter=$('#cupShatter'),pourAlert=$('#pourAlert'),pourAlertText=$('#pourAlertText');
const CRACK_AT=118,BREAK_AT=132;
function showPourAlertTwice(){pourAlertText.textContent='Pour complete — 100%! 🎉';pourAlert.classList.add('show');setTimeout(()=>{pourAlert.classList.remove('show');setTimeout(()=>{pourAlert.classList.add('show');setTimeout(()=>pourAlert.classList.remove('show'),1400)},350)},1400)}
function spawnShatterPieces(){cupShatter.innerHTML='';for(let i=0;i<16;i++){let piece=document.createElement('i'),a=Math.random()*Math.PI*2,d=70+Math.random()*160;piece.style.setProperty('--sx',Math.cos(a)*d+'px');piece.style.setProperty('--sy',(Math.sin(a)*d-30-Math.random()*70)+'px');piece.style.setProperty('--sz',(Math.random()*100-50)+'px');piece.style.setProperty('--sr',(Math.random()*720-360)+'deg');piece.style.left=(15+Math.random()*65)+'%';piece.style.top=(15+Math.random()*55)+'%';piece.style.animationDelay=(Math.random()*.12)+'s';cupShatter.append(piece)}}
function breakCup(){if(cupBroken)return;cupBroken=true;clearInterval(fillTimer);stream.classList.remove('pouring');cupWrap.classList.remove('overfilling','cracking','filling');cupWrap.classList.add('broken');order.disabled=true;order.innerHTML='Oops, cup broke — pick a size <b>↺</b>';spawnShatterPieces()}
function updateFill(){let p=Math.round(fill),visualP=Math.min(100,p);surface.style.height=visualP+'%';$('#fillPercent').textContent=visualP+'%';
  if(cupBroken)return;
  if(p>=100&&!hit100){hit100=true;order.disabled=false;order.innerHTML='Add to bag <b>→</b>';cupWrap.classList.add('full');showPourAlertTwice()}
  if(p>100){cupWrap.classList.add('overfilling');if(p>=CRACK_AT)cupWrap.classList.add('cracking');else cupWrap.classList.remove('cracking');if(p>=BREAK_AT)breakCup()}
  else{cupWrap.classList.remove('overfilling','cracking')}
}
function resetCup(){fill=0;hit100=false;cupBroken=false;clearInterval(fillTimer);cupWrap.classList.remove('full','broken','cracking','overfilling','filling');cupShatter.innerHTML='';pourAlert.classList.remove('show');order.innerHTML='Fill your cup first <b>→</b>';updateFill();order.disabled=true}
cupWrap.addEventListener('click',()=>{if(cupBroken)resetCup()});
function chooseSize(btn){$$('.size').forEach(x=>x.classList.remove('active'));btn.classList.add('active');selected=+btn.dataset.ml;$('#selectedMl').textContent=selected;$('#orderSize').textContent=selected+'ml';resetCup()}$$('.size').forEach(b=>b.addEventListener('click',()=>chooseSize(b)));
$$('.drink').forEach(b=>b.addEventListener('click',()=>{ $$('.drink').forEach(x=>x.classList.remove('active'));b.classList.add('active');$('#drinkName').innerHTML=b.dataset.name.replace(' ','<br>');$('#drinkDesc').textContent=b.dataset.desc;$('#drinkPrice').textContent=b.dataset.price;$('.cup-wrap p').innerHTML='<span id="selectedMl">'+selected+'</span>ml · '+b.dataset.name.toLowerCase();surface.style.background='linear-gradient('+b.dataset.tone+',#24100b)';stream.style.background='linear-gradient(90deg,#2d120b,'+b.dataset.tone+',#251009)';resetCup()}));
function pourStart(e){e.preventDefault();if(cupBroken)return;stream.classList.add('pouring');cupWrap.classList.add('filling');fillTimer=setInterval(()=>{fill=Math.min(140,fill+.65);updateFill()},30)}function pourStop(){stream.classList.remove('pouring');cupWrap.classList.remove('filling');clearInterval(fillTimer)}['mousedown','touchstart'].forEach(e=>pour.addEventListener(e,pourStart));['mouseup','mouseleave','touchend','touchcancel'].forEach(e=>pour.addEventListener(e,pourStop));
order.addEventListener('click',()=>{let count=$('#bagCount');count.textContent=+count.textContent+1;let drinkName=$('.drink.active')?$('.drink.active').dataset.name:'coffee';$('#toastTitle').textContent='감사합니다';$('#toastNote').textContent='Thank you — your '+drinkName+' is on its way, hero!';document.body.classList.add('happy');$('#toast').classList.add('show');let vid=$('#toastVideo');if(vid){vid.currentTime=0;vid.muted=false;vid.play().catch(()=>{vid.muted=true;vid.play()})}setTimeout(()=>{$('#toast').classList.remove('show');if(vid){vid.pause();vid.currentTime=0}},4600);setTimeout(()=>document.body.classList.remove('happy'),4600)});$$('.theme-dot').forEach(b=>b.addEventListener('click',()=>{document.body.className=b.dataset.theme}));

/* ---- 3D parallax tilt on hero art ---- */
const heroArt=$('.hero-art'),baristaImg=$('.barista');
if(heroArt&&baristaImg){heroArt.addEventListener('mousemove',e=>{let r=heroArt.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;baristaImg.style.transform='rotateY('+(x*10)+'deg) rotateX('+(y*-10)+'deg) translateZ(20px)'});heroArt.addEventListener('mouseleave',()=>{baristaImg.style.transform='rotateY(0) rotateX(0) translateZ(0)'})}
/* ---- 3D tilt on pour station cup while idle (mouse) ---- */
const pourStation=$('#pourStation');
if(pourStation&&cupWrap){pourStation.addEventListener('mousemove',e=>{if(cupBroken)return;let r=pourStation.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5;cupWrap.style.setProperty('--tilt',(x*8)+'deg')});}


/* ---- Review chatbot ---- */
const reviewToggle=$('#reviewToggle'),reviewPanel=$('#reviewPanel'),reviewClose=$('#reviewClose'),reviewForm=$('#reviewForm'),reviewInput=$('#reviewInput'),reviewMessages=$('#reviewMessages');
function openReview(){reviewPanel.classList.add('open');reviewPanel.setAttribute('aria-hidden','false');reviewInput.focus()}
function closeReview(){reviewPanel.classList.remove('open');reviewPanel.setAttribute('aria-hidden','true')}
reviewToggle.addEventListener('click',()=>{reviewPanel.classList.contains('open')?closeReview():openReview()});
reviewClose.addEventListener('click',closeReview);
function addReviewMsg(text,who){let d=document.createElement('div');d.className='review-msg '+who;d.textContent=text;reviewMessages.append(d);reviewMessages.scrollTop=reviewMessages.scrollHeight}
const POSITIVE_WORDS=['good','great','amazing','awesome','love','loved','delicious','excellent','tasty','best','wonderful','perfect','fantastic','nice','happy','yummy','fresh','smooth','friendly','fast'];
const NEGATIVE_WORDS=['bad','terrible','awful','worst','hate','hated','cold','slow','late','rude','disgusting','burnt','bitter','stale','poor','disappointed','disappointing','wrong','spilled','expensive','horrible'];
function reviewSentiment(text){let t=text.toLowerCase();let score=0;POSITIVE_WORDS.forEach(w=>{if(t.includes(w))score++});NEGATIVE_WORDS.forEach(w=>{if(t.includes(w))score--});return score}
reviewForm.addEventListener('submit',e=>{
  e.preventDefault();
  let text=reviewInput.value.trim();
  if(!text)return;
  addReviewMsg(text,'user');
  reviewInput.value='';
  setTimeout(()=>{
    let score=reviewSentiment(text);
    let reply;
    if(score>0){reply="Thank you so much for the kind words! 🎉 It really made our coffeeman's day — see you for your next cup!"}
    else if(score<0){reply="I'm so sorry to hear that. 💔 That's not the Poojbucks experience we want for you — we'll do better next time, I promise."}
    else{reply="Thanks for sharing! Tell me a bit more — was your coffee good, or is there something we should fix?"}
    addReviewMsg(reply,'bot');
  },500);
});
