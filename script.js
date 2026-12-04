const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const progress=$('#progress'), backTop=$('#backTop');
function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%';backTop.classList.toggle('show',scrollY>650)}
addEventListener('scroll',updateScroll,{passive:true});updateScroll();
$('#openStory').addEventListener('click',()=>$('#apology').scrollIntoView({behavior:'smooth'}));
backTop.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});$$('.reveal').forEach(el=>io.observe(el));
// Gentle 3D tilt: desktop pointer only, with no movement on touch devices.
if(matchMedia('(hover:hover) and (pointer:fine)').matches){$$('.tilt-card').forEach(card=>{card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(900px) rotateY(${x*5}deg) rotateX(${-y*4}deg) translateY(-2px)`});card.addEventListener('pointerleave',()=>card.style.transform='')})}
// Photo lightbox.
const modal=$('#photoModal'),modalImage=$('#modalImage'),modalCaption=$('#modalCaption');
$$('.memory-card').forEach(card=>card.addEventListener('click',()=>{const img=card.querySelector('img'),caption=card.querySelector('.memory-caption p');modalImage.src=img.src;modalImage.alt=img.alt;modalCaption.textContent=caption.textContent;modal.classList.add('open');modal.setAttribute('aria-hidden','false')}));
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true')}$('#closeModal').addEventListener('click',closeModal);modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
// Promise cards reveal one at a time.
$$('.promise-card').forEach(card=>card.addEventListener('click',()=>{card.classList.toggle('open');card.querySelector('.tap-note').textContent=card.classList.contains('open')?'A PROMISE I WANT TO KEEP':'TAP TO REVEAL'}));
// Final letter envelope.
$('#openEnvelope').addEventListener('click',()=>{const env=$('#finalEnvelope');env.classList.add('open');$('#envelopePrompt').textContent='A little letter, with all my heart ♡';$('#openEnvelope').setAttribute('aria-expanded','true')});
// Star field, lightweight and responsive.
const canvas=$('#stars'),ctx=canvas.getContext('2d');let stars=[];function resize(){const dpr=Math.min(devicePixelRatio||1,2);canvas.width=innerWidth*dpr;canvas.height=innerHeight*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);stars=Array.from({length:Math.min(95,Math.floor(innerWidth/8))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.5+.25,a:Math.random()*.55+.15,s:Math.random()*.009+.002}))}function draw(){ctx.clearRect(0,0,innerWidth,innerHeight);for(const p of stars){p.a+=Math.sin(Date.now()*p.s)*.002;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=`rgba(248,222,239,${Math.max(.08,Math.min(.75,p.a))})`;ctx.fill()}requestAnimationFrame(draw)}addEventListener('resize',resize);resize();draw();
