(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const progress = $('#progress');
  const backTop = $('#backTop');

  // Reading progress + back-to-top.
  function onScroll(){
    const max = document.documentElement.scrollHeight - innerHeight;
    if(progress) progress.style.width = `${max > 0 ? (scrollY/max)*100 : 0}%`;
    backTop?.classList.toggle('show', scrollY > 650);
  }
  addEventListener('scroll', onScroll, {passive:true}); onScroll();
  backTop?.addEventListener('click', () => scrollTo({top:0, behavior:'smooth'}));

  // Navigational buttons.
  const go = id => document.getElementById(id)?.scrollIntoView({behavior:'smooth', block:'start'});
  $('#beginButton')?.addEventListener('click', () => go('apology'));
  $$('[data-go]').forEach(btn => btn.addEventListener('click', () => go(btn.dataset.go)));
  $('#castleEnter')?.addEventListener('click', () => {
    const castle = $('#castleEnter');
    castle.classList.add('open');
    $('#castleHint').textContent = 'The gates are opening… ♡';
    setTimeout(() => go('apology'), 720);
  });

  // Reveal elements progressively, but never hide content if JS/observer is unavailable.
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if(entry.isIntersecting){ entry.target.classList.add('in-view'); observer.unobserve(entry.target); }
    }), {threshold:.08});
    $$('.letter-paper,.apology-aside,.memory-stage,.adore-photo-wrap,.adore-copy,.promise-card,.future-art,.future-copy,.final-heading,.storybook-button,.final-letter-wrap,.last-photo-wrap').forEach(el => observer.observe(el));
  }

  // Memories are deliberately shown in an ordered, one-at-a-time journey.
  const memories = [
    {src:'assets/memory-formal.webp', alt:'Devansh and Pari in blue traditional outfits', kicker:'A LITTLE ROYAL MOMENT', title:'A page from our fairytale.', text:"That day felt like a page from a fairytale we hadn't written yet. I hope you know how beautiful you looked through my eyes."},
    {src:'assets/memory-mirror.webp', alt:'A close mirror selfie of Devansh and Pari', kicker:'CLOSE ENOUGH', title:'My favourite kind of company.', text:"Some of my favourite places are simply wherever you're standing beside me. Even a mirror selfie becomes a memory I want to keep."},
    {src:'assets/memory-playful.webp', alt:'A playful shopping mirror selfie together', kicker:'OUR SILLY LITTLE WORLD', title:'Never lose that spark.', text:"I hope we never outgrow the little things that make us laugh, the ridiculous moments, and the joy of being wonderfully ourselves."},
    {src:'assets/memory-shopping.webp', alt:'Devansh and Pari on a shopping day', kicker:'ORDINARY MAGIC', title:'An afternoon worth keeping.', text:"A little wandering, a little mischief, and my favourite company. I want a lifetime of ordinary days that somehow become extraordinary."},
    {src:'assets/memory-gymfull.webp', alt:'Devansh and Pari together at the gym', kicker:'FROM THE BEGINNING', title:'Who knew an ordinary day…', text:"…could become part of my favourite story? Sometimes I think about how unexpectedly life brought you into my world."},
    {src:'assets/pari-rose.webp', alt:'Pari with a yellow rose in her hair', kicker:'MY FAVOURITE SUNSHINE', title:'A smile I carry with me.', text:"There are a thousand pretty things in the world. Your smile is still one of my favourite sights, and I hope life gives you a thousand reasons to wear it."},
    {src:'assets/pari-creative.webp', alt:'Pari focused on a creative activity', kicker:'THE PERSON YOU ARE', title:'All the little things that make you you.', text:"I adore your curious mind, your little worlds, your ambitions, and the way you care about things that matter to you. I hope you never stop becoming."}
  ];
  let memoryIndex = 0;
  const memoryPhoto = $('#memoryPhoto'), memoryKicker = $('#memoryKicker'), memoryTitle = $('#memoryTitle'), memoryText = $('#memoryText'), memoryCount = $('#memoryCount'), memoryDots = $('#memoryDots'), memoryStage = $('#memoryStage');
  function renderMemory(index, direction=1){
    memoryIndex = (index + memories.length) % memories.length;
    const item = memories[memoryIndex];
    memoryStage?.classList.remove('turn-in');
    if(memoryStage){ memoryStage.classList.add('turn-out'); }
    setTimeout(() => {
      memoryPhoto.src = item.src; memoryPhoto.alt = item.alt;
      memoryKicker.textContent = item.kicker; memoryTitle.textContent = item.title; memoryText.textContent = item.text;
      memoryCount.innerHTML = `${String(memoryIndex+1).padStart(2,'0')} <span>/ ${String(memories.length).padStart(2,'0')}</span>`;
      $$('.memory-dots button').forEach((dot,i) => { dot.classList.toggle('active', i===memoryIndex); dot.setAttribute('aria-current', i===memoryIndex ? 'step' : 'false'); });
      memoryStage?.classList.remove('turn-out'); memoryStage?.classList.add('turn-in');
    }, 190);
  }
  memories.forEach((_,i) => {
    const dot = document.createElement('button'); dot.type='button'; dot.setAttribute('aria-label', `Show memory ${i+1}`); dot.addEventListener('click',()=>renderMemory(i)); memoryDots.append(dot);
  });
  renderMemory(0);
  $('#memoryPrev')?.addEventListener('click',()=>renderMemory(memoryIndex-1,-1));
  $('#memoryNext')?.addEventListener('click',()=>renderMemory(memoryIndex+1,1));
  let touchX = null;
  memoryStage?.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX},{passive:true});
  memoryStage?.addEventListener('touchend',e=>{if(touchX===null)return;const dx=e.changedTouches[0].clientX-touchX;if(Math.abs(dx)>55)renderMemory(memoryIndex+(dx<0?1:-1));touchX=null},{passive:true});

  // Clickable promise cards flip/reveal their own message.
  $$('.promise-card').forEach(card => card.addEventListener('click', () => {
    const open = card.classList.toggle('open');
    const hint = $('small', card); if(hint) hint.textContent = open ? 'A PROMISE I WANT TO KEEP' : 'TOUCH TO REVEAL';
  }));

  // Either fairytale couple illustration can reveal the real kissing photograph.
  function revealOurKiss(){
    const reveal = $('#kissReveal');
    if(!reveal) return;
    reveal.classList.add('show'); reveal.setAttribute('aria-hidden','false');
    $('#revealKiss')?.classList.add('revealed');
    const cta = $('#revealKiss .storybook-cta');
    if(cta) cta.textContent = 'A fairytale was lovely. This moment is ours. ♡';
    const next = $('#toFinal'); if(next) next.hidden = false;
    setTimeout(() => reveal.scrollIntoView({behavior:'smooth', block:'center'}), 240);
    burstDecorations($('#finalReveal'), 12);
  }
  $('#revealKiss')?.addEventListener('click', revealOurKiss);
  $('#futureCoupleReveal')?.addEventListener('click', () => {
    go('finalReveal');
    setTimeout(revealOurKiss, 850);
  });
  $('#toFinal')?.addEventListener('click',()=>go('ending'));

  // Final wax-seal envelope. When opened, the letter becomes normal-flow content
  // (not a fixed-height scrolling panel), so the entire message and next photo can
  // be reached with the phone's regular page scroll.
  $('#openLetter')?.addEventListener('click', () => {
    const envelope = $('#finalEnvelope');
    envelope?.classList.add('open');
    const seal = $('#openLetter');
    if (seal) seal.setAttribute('aria-expanded', 'true');
    const hint = $('#envelopeHint');
    if (hint) hint.textContent = 'Take your time, my princess ♡';
    burstDecorations($('#ending'), 10);
  });

  // Photo lightbox for the ordered memory image.
  const lightbox = $('#lightbox'), lightboxImage = $('#lightboxImage'), lightboxCaption = $('#lightboxCaption');
  function openLightbox(src,alt,caption){lightboxImage.src=src;lightboxImage.alt=alt;lightboxCaption.textContent=caption;lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
  function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');document.body.style.overflow='';}
  $('#memoryPhotoButton')?.addEventListener('click',()=>{const m=memories[memoryIndex];openLightbox(m.src,m.alt,m.text)});
  $('#lightboxClose')?.addEventListener('click',closeLightbox);
  lightbox?.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()});
  addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox()});

  // Decorations on EVERY scene. Touching one makes two more bloom nearby.
  const symbols = ['♡','🎀','✿','❀','♥','✧'];
  const scenes = $$('.scene');
  scenes.forEach((scene,sceneIndex)=>{
    const layer = $('.ornament-layer',scene); if(!layer)return;
    const count = sceneIndex===0 ? 7 : 5;
    for(let i=0;i<count;i++) addOrnament(layer, i, false);
    layer.addEventListener('click',e=>{
      const button=e.target.closest('.ornament'); if(!button)return;
      const r=button.getBoundingClientRect(),sr=layer.getBoundingClientRect();
      const x=(r.left+r.width/2-sr.left)/sr.width*100, y=(r.top+r.height/2-sr.top)/sr.height*100;
      button.classList.add('burst');
      setTimeout(()=>button.remove(),1300);
      for(let n=0;n<2;n++) addOrnament(layer, Math.floor(Math.random()*symbols.length), true, x+(Math.random()*12-6), y+(Math.random()*10-5));
    });
  });
  function addOrnament(layer,index,burst=false,x,y){
    const el=document.createElement('button'); el.type='button'; el.className='ornament'; el.textContent=symbols[index%symbols.length];
    el.setAttribute('aria-label','Touch to make more little decorations');
    const left=x ?? (7+Math.random()*86), top=y ?? (12+Math.random()*75);
    el.style.left=`${left}%`; el.style.top=`${top}%`; el.style.setProperty('--dur',`${6+Math.random()*7}s`); el.style.setProperty('--size',`${15+Math.random()*13}px`);
    if(burst){el.style.setProperty('--dx',`${Math.random()*60-30}px`);}
    layer.append(el);
  }
  function burstDecorations(scene,count){
    const layer=$('.ornament-layer',scene);if(!layer)return;
    for(let i=0;i<count;i++)addOrnament(layer,Math.floor(Math.random()*symbols.length),true,18+Math.random()*64,35+Math.random()*35);
  }

  // Desktop pointer depth for the castle and hero title; disabled for touch/reduced-motion.
  const castleWrap=$('#castleWrap');
  if(castleWrap && matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    castleWrap.addEventListener('pointermove',e=>{const r=castleWrap.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;const building=$('.castle-building',castleWrap);if(building)building.style.transform=`translateX(-50%) rotateY(${x*7}deg) rotateX(${-y*4}deg)`;});
    castleWrap.addEventListener('pointerleave',()=>{const building=$('.castle-building',castleWrap);if(building&&!$('#castleEnter').classList.contains('open'))building.style.transform='';});
  }
})();
