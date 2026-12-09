/* Acollits.cat · Mapa mental de les emocions (intensitat × durada, amb les connexions entre emocions; fitxer independent) */
(function(){try{
const U={
ca:{map:'Mapa mental',ttl:'Mapa de les emocions',int:'Intensitat',dur:'Durada',lo:'baixa',mi:'mitjana',hi:'alta',sh:'curta',md:'mitjana',lg:'llarga',hint:'Toca una emoció per veure amb quines altres està connectada.',con:'Connectada amb',rd:'Llegeix l\'emoció',bk:'Torna a l\'emocionari',zi:'Ampliar',zo:'Reduir'},
es:{map:'Mapa mental',ttl:'Mapa de las emociones',int:'Intensidad',dur:'Duración',lo:'baja',mi:'media',hi:'alta',sh:'corta',md:'media',lg:'larga',hint:'Toca una emoción para ver con cuáles está conectada.',con:'Conectada con',rd:'Leer la emoción',bk:'Volver al emocionario',zi:'Ampliar',zo:'Reducir'},
en:{map:'Mind map',ttl:'Map of emotions',int:'Intensity',dur:'Duration',lo:'low',mi:'medium',hi:'high',sh:'short',md:'medium',lg:'long',hint:'Tap an emotion to see which others it is connected to.',con:'Connected with',rd:'Read about it',bk:'Back to the emotions book',zi:'Zoom in',zo:'Zoom out'},
fr:{map:'Carte mentale',ttl:'Carte des émotions',int:'Intensité',dur:'Durée',lo:'faible',mi:'moyenne',hi:'forte',sh:'courte',md:'moyenne',lg:'longue',hint:'Touche une émotion pour voir avec lesquelles elle est liée.',con:'Liée à',rd:'Lire l\'émotion',bk:'Retour à l\'émotionnaire',zi:'Agrandir',zo:'Réduire'},
pt:{map:'Mapa mental',ttl:'Mapa das emoções',int:'Intensidade',dur:'Duração',lo:'baixa',mi:'média',hi:'alta',sh:'curta',md:'média',lg:'longa',hint:'Toca numa emoção para veres com quais está ligada.',con:'Ligada a',rd:'Ler a emoção',bk:'Voltar ao emocionário',zi:'Aumentar',zo:'Diminuir'},
ro:{map:'Hartă mentală',ttl:'Harta emoțiilor',int:'Intensitate',dur:'Durată',lo:'scăzută',mi:'medie',hi:'mare',sh:'scurtă',md:'medie',lg:'lungă',hint:'Atinge o emoție ca să vezi cu care este legată.',con:'Legată de',rd:'Citește emoția',bk:'Înapoi la emoționar',zi:'Mărește',zo:'Micșorează'},
ru:{map:'Ментальная карта',ttl:'Карта эмоций',int:'Интенсивность',dur:'Длительность',lo:'низкая',mi:'средняя',hi:'высокая',sh:'короткая',md:'средняя',lg:'долгая',hint:'Нажми на эмоцию, чтобы увидеть, с какими она связана.',con:'Связана с',rd:'Читать об эмоции',bk:'Назад к словарю эмоций',zi:'Увеличить',zo:'Уменьшить'},
uk:{map:'Ментальна карта',ttl:'Карта емоцій',int:'Інтенсивність',dur:'Тривалість',lo:'низька',mi:'середня',hi:'висока',sh:'коротка',md:'середня',lg:'довга',hint:'Торкнися емоції, щоб побачити, з якими вона пов’язана.',con:'Пов’язана з',rd:'Читати про емоцію',bk:'Назад до словника емоцій',zi:'Збільшити',zo:'Зменшити'},
tl:{map:'Mind map',ttl:'Mapa ng mga emosyon',int:'Tindi',dur:'Tagal',lo:'mahina',mi:'katamtaman',hi:'malakas',sh:'maikli',md:'katamtaman',lg:'mahaba',hint:'I-tap ang isang emosyon para makita kung alin ang kaugnay nito.',con:'Kaugnay ng',rd:'Basahin ang emosyon',bk:'Bumalik sa aklat ng emosyon',zi:'I-zoom in',zo:'I-zoom out'},
zh:{map:'思维导图',ttl:'情绪地图',int:'强度',dur:'持续时间',lo:'低',mi:'中',hi:'高',sh:'短',md:'中',lg:'长',hint:'点一个情绪，看看它和哪些情绪相连。',con:'相连的情绪',rd:'阅读这个情绪',bk:'返回情绪小册子',zi:'放大',zo:'缩小'},
ar:{map:'خريطة ذهنية',ttl:'خريطة المشاعر',int:'الشدة',dur:'المدة',lo:'منخفضة',mi:'متوسطة',hi:'عالية',sh:'قصيرة',md:'متوسطة',lg:'طويلة',hint:'المس أحد المشاعر لترى بأي مشاعر أخرى يرتبط.',con:'مرتبط بـ',rd:'اقرأ عن الشعور',bk:'العودة إلى دفتر المشاعر',zi:'تكبير',zo:'تصغير'},
ur:{map:'ذہنی نقشہ',ttl:'جذبات کا نقشہ',int:'شدت',dur:'دورانیہ',lo:'کم',mi:'درمیانی',hi:'زیادہ',sh:'مختصر',md:'درمیانہ',lg:'طویل',hint:'کسی جذبے کو چھوؤ تاکہ دیکھو وہ کن سے جڑا ہے۔',con:'جڑا ہوا',rd:'اس جذبے کے بارے میں پڑھو',bk:'جذبات کی کتاب پر واپس',zi:'بڑا کرو',zo:'چھوٹا کرو'},
hi:{map:'माइंड मैप',ttl:'भावनाओं का नक्शा',int:'तीव्रता',dur:'अवधि',lo:'कम',mi:'मध्यम',hi:'ज़्यादा',sh:'छोटी',md:'मध्यम',lg:'लंबी',hint:'किसी भावना को छुओ और देखो वह किनसे जुड़ी है।',con:'इनसे जुड़ी',rd:'इस भावना के बारे में पढ़ो',bk:'भावनाओं की किताब पर वापस',zi:'बड़ा करो',zo:'छोटा करो'},
bn:{map:'মাইন্ড ম্যাপ',ttl:'অনুভূতির মানচিত্র',int:'তীব্রতা',dur:'সময়কাল',lo:'কম',mi:'মাঝারি',hi:'বেশি',sh:'ছোট',md:'মাঝারি',lg:'দীর্ঘ',hint:'একটি অনুভূতি ছোঁও, দেখো সেটা কাদের সঙ্গে যুক্ত।',con:'যুক্ত',rd:'এই অনুভূতি সম্পর্কে পড়ো',bk:'অনুভূতির বইয়ে ফিরে যাও',zi:'বড় করো',zo:'ছোট করো'},
pa:{map:'ਮਾਈਂਡ ਮੈਪ',ttl:'ਭਾਵਨਾਵਾਂ ਦਾ ਨਕਸ਼ਾ',int:'ਤੀਬਰਤਾ',dur:'ਮਿਆਦ',lo:'ਘੱਟ',mi:'ਦਰਮਿਆਨੀ',hi:'ਵੱਧ',sh:'ਛੋਟੀ',md:'ਦਰਮਿਆਨੀ',lg:'ਲੰਮੀ',hint:'ਕਿਸੇ ਭਾਵਨਾ ਨੂੰ ਛੂਹੋ ਤੇ ਵੇਖੋ ਉਹ ਕਿਨ੍ਹਾਂ ਨਾਲ ਜੁੜੀ ਹੈ।',con:'ਜੁੜੀ ਹੋਈ',rd:'ਇਸ ਭਾਵਨਾ ਬਾਰੇ ਪੜ੍ਹੋ',bk:'ਭਾਵਨਾਵਾਂ ਦੀ ਕਿਤਾਬ ਤੇ ਵਾਪਸ',zi:'ਵੱਡਾ ਕਰੋ',zo:'ਛੋਟਾ ਕਰੋ'},
hy:{map:'Մտքի քարտեզ',ttl:'Զգացմունքների քարտեզ',int:'Ուժգնություն',dur:'Տևողություն',lo:'ցածր',mi:'միջին',hi:'բարձր',sh:'կարճ',md:'միջին',lg:'երկար',hint:'Սեղմիր զգացմունքի վրա՝ տեսնելու, թե որոնց հետ է կապված։',con:'Կապված է',rd:'Կարդալ զգացմունքի մասին',bk:'Վերադառնալ զգացմունքների գրքին',zi:'Մեծացնել',zo:'Փոքրացնել'}};

/* id: [intensitat 1-10, durada 1-10] (valoració orientativa, amb finalitat pedagògica) */
const P={tendresa:[3,5],amor:[7,9],odi:[9,9],ira:[9,3],irritacio:[4,5],tensio:[6,5],alleujament:[4,2],serenitat:[2,7],felicitat:[5,9],alegria:[7,3],tristesa:[6,6],compassio:[5,5],remordiment:[6,5],culpa:[6,7],vergonya:[7,3],inseguretat:[5,7],timidesa:[3,8],confusio:[5,3],por:[8,3],sorpresa:[6,1],fastic:[6,2],hostilitat:[6,8],acceptacio:[3,8],incomprensio:[5,5],desemparament:[7,6],solitud:[6,8],nostalgia:[5,7],malenconia:[3,7],avorriment:[2,5],illusio:[5,6],entusiasme:[8,4],euforia:[10,2],desanim:[4,7],decepcio:[5,3],frustracio:[6,4],admiracio:[5,3],gelosia:[7,6],desig:[7,6],satisfaccio:[4,4],orgull:[6,5],plaer:[5,2],gratitud:[5,5]};
const W=1400,H=940,L=96,R=1360,TP=44,BT=850,COL={b:['#e8f7ed','#2e9e4f'],m:['#fdeaea','#d62828'],x:['#e8f1fb','#2f8fd6']};
const PK={ca:'Tria una emoció',es:'Elige una emoción',en:'Choose an emotion',fr:'Choisis une émotion',pt:'Escolhe uma emoção',ro:'Alege o emoție',ru:'Выбери эмоцию',uk:'Обери емоцію',tl:'Pumili ng emosyon',zh:'选择一个情绪',ar:'اختر شعورًا',ur:'کوئی جذبہ چنو',hi:'कोई भावना चुनो',bn:'একটি অনুভূতি বেছে নাও',pa:'ਕੋਈ ਭਾਵਨਾ ਚੁਣੋ',hy:'Ընտրիր զգացմունք'};
let sel=null,zoom=1,cache={};

function A(){return window.EMOAPI;}
function T(){const a=A(),c=a?a.code():'ca';return Object.assign({},U.en,U[c]||{},{pick:PK[c]||PK.en});}
function esc2(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
const px=d=>L+50+(d-1)/9*(R-L-100),py=i=>BT-50-(i-1)/9*(BT-TP-100);

/* posicions: cada emoció ocupa una caixa (cercle + nom) i s'evita que se superposin; depèn de l'idioma */
function tw(str){let w=0;for(const ch of String(str)){w+=ch.charCodeAt(0)>0x2e80?18:9.4;}return w;}
function build(){
 const a=A(),l=a.lang();if(cache[l])return cache[l];
 const ids=a.E.map(x=>x.id),pos={},BW={},BH=80,GAP=8;
 a.E.forEach((x,k)=>{const p=P[x.id]||[5,5],w=Math.max(60,tw(a.nmOf(x,l))+10);BW[x.id]=w;pos[x.id]={ax:px(p[1]),ay:py(p[0]),x:px(p[1])+Math.cos(k*2.4)*14,y:py(p[0])+Math.sin(k*2.4)*14};});
 const minX=L+40,maxX=R-40,minY=TP+30,maxY=BT-56;
 function sweep(k){let moved=0;
  for(let u=0;u<ids.length;u++)for(let v=u+1;v<ids.length;v++){
   const p=pos[ids[u]],q=pos[ids[v]];const dx=q.x-p.x,dy=q.y-p.y;
   const ox=(BW[ids[u]]+BW[ids[v]])/2+GAP-Math.abs(dx),oy=BH+GAP-Math.abs(dy);
   if(ox>0&&oy>0){moved++;
    if(oy<=ox){const m=oy/2*(dy>=0?1:-1);p.y-=m;q.y+=m;}else{const m=ox/2*(dx>=0?1:-1);p.x-=m;q.x+=m;}}}
  ids.forEach(i=>{const p=pos[i];p.x=Math.max(minX,Math.min(maxX,p.x));p.y=Math.max(minY,Math.min(maxY,p.y));});
  return moved;}
 for(let it=0;it<900;it++){
  const k=it<500?0.012:0.0;
  ids.forEach(i=>{const p=pos[i];p.x+=(p.ax-p.x)*k;p.y+=(p.ay-p.y)*k;});
  if(sweep(it)===0&&it>40)break;}
 for(let it=0;it<400;it++){if(sweep(it)===0)break;}
 const ed=[],seen={};
 a.E.forEach(x=>{const m=(x.c||'').match(/\{\{(\w+)\}\}/g)||[];m.forEach(t=>{const y=t.slice(2,-2);if(!a.BY[y]||y===x.id)return;const k=[x.id,y].sort().join('|');if(!seen[k]){seen[k]=1;ed.push([x.id,y]);}});});
 const nb={};ids.forEach(i=>nb[i]=[]);ed.forEach(e=>{nb[e[0]].push(e[1]);nb[e[1]].push(e[0]);});
 return cache[l]={pos:pos,ed:ed,nb:nb,bw:BW};}

function level(v,k){const T0=T();return v<=3?T0[k==='i'?'lo':'sh']:v>=8?T0[k==='i'?'hi':'lg']:T0[k==='i'?'mi':'md'];}

function svg(){
 const a=A(),t=T(),c=build(),l=a.lang();
 let s='<svg id="emomapSvg" viewBox="0 0 '+W+' '+H+'" role="group" aria-label="'+esc2(t.ttl)+'" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="'+W+'" height="'+H+'" fill="#fff"/>';
 for(let k=1;k<=3;k++){const gx=L+(R-L)*k/4,gy=BT-(BT-TP)*k/4;s+='<line x1="'+gx+'" y1="'+TP+'" x2="'+gx+'" y2="'+BT+'" stroke="#eef0f3"/><line x1="'+L+'" y1="'+gy+'" x2="'+R+'" y2="'+gy+'" stroke="#eef0f3"/>';}
 s+='<defs><marker id="emoar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#545d69"/></marker></defs>'
 +'<line x1="'+L+'" y1="'+BT+'" x2="'+(R+10)+'" y2="'+BT+'" stroke="#545d69" stroke-width="2.5" marker-end="url(#emoar)"/><line x1="'+L+'" y1="'+BT+'" x2="'+L+'" y2="'+(TP-10)+'" stroke="#545d69" stroke-width="2.5" marker-end="url(#emoar)"/>'
 +'<g font-family="inherit" fill="#394452" font-size="19" font-weight="700"><text x="'+((L+R)/2)+'" y="'+(BT+48)+'" text-anchor="middle">'+esc2(t.dur)+' →</text><text transform="translate(26 '+((TP+BT)/2)+') rotate(-90)" text-anchor="middle">'+esc2(t.int)+' →</text></g>'
 +'<g font-size="13" fill="#6d7580"><text x="'+(L+6)+'" y="'+(BT+20)+'">'+esc2(t.sh)+'</text><text x="'+R+'" y="'+(BT+20)+'" text-anchor="end">'+esc2(t.lg)+'</text><text x="'+(L-10)+'" y="'+(BT-4)+'" text-anchor="end">'+esc2(t.lo)+'</text><text x="'+(L-10)+'" y="'+(TP+14)+'" text-anchor="end">'+esc2(t.hi)+'</text></g>';
 s+='<g id="emoEdges">'+c.ed.map(e=>{const p=c.pos[e[0]],q=c.pos[e[1]];return '<line class="mE" data-a="'+e[0]+'" data-b="'+e[1]+'" x1="'+p.x.toFixed(1)+'" y1="'+p.y.toFixed(1)+'" x2="'+q.x.toFixed(1)+'" y2="'+q.y.toFixed(1)+'"/>';}).join('')+'</g><g id="emoNodes">';
 a.E.forEach(x=>{const p=c.pos[x.id],co=COL[x.g]||COL.x,nm=a.nmOf(x,l);
  s+='<g class="mN" tabindex="0" role="button" data-id="'+x.id+'" aria-label="'+esc2(nm)+'" transform="translate('+p.x.toFixed(1)+' '+p.y.toFixed(1)+')"><circle r="25" fill="'+co[0]+'" stroke="'+co[1]+'" stroke-width="3"/><text y="9" text-anchor="middle" font-size="26">'+x.e+'</text><text class="mL" y="48" text-anchor="middle" font-size="16">'+esc2(nm)+'</text></g>';});
 return s+'</g></svg>';}

function panel(){
 const a=A(),t=T(),l=a.lang(),RT=a.RT||{},X=a.SX();
 if(!sel||!a.BY[sel])return '<p class="note" role="status">'+esc2(t.hint)+'</p>';
 const x=a.BY[sel],c=build(),p=P[x.id]||[5,5],nm=a.nmOf(x,l),ca=l!=='ca'?x.n.ca:'',T2=a.tOf(x,l);
 const dir=(l!=='ca'&&RT[l])?' dir="rtl"':' dir="ltr"';
 return '<section class="panel emoMP emoD emo-'+x.g+'"'+dir+' role="status"><div class="emoH"><span class="emoE" aria-hidden="true">'+x.e+'</span><div><h3>'+esc2(nm)+'</h3>'+(ca?'<p class="note">'+esc2(ca)+'</p>':'')+'</div></div>'
  +'<p class="emoP"><b>'+esc2(t.int)+':</b> '+esc2(level(p[0],'i'))+' · <b>'+esc2(t.dur)+':</b> '+esc2(level(p[1],'d'))+'</p>'
  +'<p class="emoP">'+esc2(T2.i)+'</p><p class="emoP">'+esc2(T2.d)+'</p><p class="emoP">'+esc2(T2.x)+'</p><h4>'+esc2(T2.q)+'</h4><p class="emoP">'+esc2(T2.a)+'</p><p class="emoP">'+a.clo(T2.c,l)+'</p>'
  +(c.nb[x.id].length?'<p class="emoP"><b>'+esc2(t.con)+':</b> '+c.nb[x.id].map(id=>'<button type="button" class="emoL" data-mo="'+id+'">'+esc2(a.nmOf(a.BY[id],l).toLowerCase())+'</button>').join(' ')+'</p>':'')
  +'<div class="obsnav"><span><button type="button" class="ghost" id="emomap-ls" data-lbl="🔊 '+esc2(X.lis)+'">🔊 '+esc2(X.lis)+'</button></span></div></section>';}

function paint(root,go){
 const sv=root.querySelector('#emomapSvg');if(!sv)return;const c=build();
 const near=sel?new Set([sel].concat(c.nb[sel]||[])):null;
 sv.querySelectorAll('.mN').forEach(g=>{const id=g.dataset.id;g.classList.toggle('sel',id===sel);g.classList.toggle('dim',!!near&&!near.has(id));});
 sv.querySelectorAll('.mE').forEach(e=>{const on=!!sel&&(e.dataset.a===sel||e.dataset.b===sel);e.classList.toggle('on',on);e.classList.toggle('dim',!!sel&&!on);});
 const ph=root.querySelector('#emomapInfo');if(ph){ph.innerHTML=panel();bindInfo(root);}
 const dd=root.querySelector('#emomap-sel');if(dd)dd.value=sel||'';
 if(sel){try{const c2=build(),p2=c2.pos[sel],w2=root.querySelector('.emomapwrap'),k2=sv.getBoundingClientRect().width/W;if(p2&&w2)w2.scrollTo({left:Math.max(0,p2.x*k2-w2.clientWidth/2),top:Math.max(0,p2.y*k2-w2.clientHeight/2),behavior:'smooth'});}catch(_){}}
 if(go&&sel){try{ph.scrollIntoView({behavior:'smooth',block:'start'});}catch(_){}}
 /* porta els nodes connectats al davant */
 if(sel){const gN=sv.querySelector('#emoNodes');near.forEach(id=>{const g=sv.querySelector('.mN[data-id="'+id+'"]');if(g)gN.appendChild(g);});}
}
function bindInfo(root){
 root.querySelectorAll('[data-mo],[data-eo]').forEach(b=>b.onclick=()=>{sel=b.dataset.mo||b.dataset.eo;paint(root,true);});
 const ls=root.querySelector('#emomap-ls');if(ls)ls.onclick=()=>{const a=A(),x=a.BY[sel];if(!x||typeof speak!=='function')return;const l=a.lang();speak(a.nmOf(x,l),(a.TAG&&a.TAG[l])||'ca-ES',ls);};}
function size(root){
 const w=root.querySelector('.emomapwrap'),sv=root.querySelector('#emomapSvg');if(!w||!sv)return;
 const cw=w.clientWidth||root.clientWidth||900,vh=(window.innerHeight||800)*0.78,base=Math.max(280,Math.min(cw-2,vh*W/H));sv.style.width=Math.round(base*zoom)+'px';}
if(!window._emomapRz){window._emomapRz=1;let tm;window.addEventListener('resize',()=>{clearTimeout(tm);tm=setTimeout(()=>{const r=document.getElementById('emomapRoot');if(r&&r.querySelector('#emomapSvg'))size(r);},120);});}
function render(root){
 const a=A();if(!a||!root)return;const t=T(),l=a.lang();
 const sw=['b','m','x'].map(k=>'<span class="emoLg"><i style="background:'+COL[k][0]+';border-color:'+COL[k][1]+'"></i>'+esc2(a.SX()[k])+'</span>').join('');
 const opts=a.E.slice().sort((p,q)=>a.nmOf(p,l).localeCompare(a.nmOf(q,l),l==='ca'?'ca':(l==='tl'?'fil':l))).map(x=>'<option value="'+x.id+'">'+x.e+' '+esc2(a.nmOf(x,l))+'</option>').join('');
 root.innerHTML='<div class="emomapbar"><button type="button" class="ghost" id="emomap-bk">← '+esc2(t.bk)+'</button><span class="emomapz"><button type="button" class="ghost" id="emomap-zo" aria-label="'+esc2(t.zo)+'">−</button><button type="button" class="ghost" id="emomap-zi" aria-label="'+esc2(t.zi)+'">+</button></span></div>'
  +'<h3 class="emomapt">🕸️ '+esc2(t.ttl)+'</h3><select id="emomap-sel" class="emomapsel" aria-label="'+esc2(t.pick)+'"><option value="">'+esc2(t.pick)+'…</option>'+opts+'</select><div class="emoLgs">'+sw+'</div>'
  +'<div class="emomapgrid"><div id="emomapInfo"></div><div class="emomapwrap" dir="ltr" tabindex="0">'+svg()+'</div></div>';
 size(root);
 const sv=root.querySelector('#emomapSvg');
 sv.addEventListener('click',e=>{const g=e.target.closest('.mN');if(g){sel=sel===g.dataset.id?null:g.dataset.id;paint(root,true);}else if(sel){sel=null;paint(root);}});
 sv.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const g=e.target.closest&&e.target.closest('.mN');if(g){e.preventDefault();sel=sel===g.dataset.id?null:g.dataset.id;paint(root);const g2=sv.querySelector('.mN[data-id="'+g.dataset.id+'"]');if(g2)g2.focus();}});
 root.querySelector('#emomap-sel').onchange=function(){sel=this.value||null;paint(root,true);};
 root.querySelector('#emomap-bk').onclick=()=>A().close();
 root.querySelector('#emomap-zi').onclick=()=>{zoom=Math.min(2.6,zoom*1.25);size(root);};
 root.querySelector('#emomap-zo').onclick=()=>{zoom=Math.max(0.5,zoom/1.25);size(root);};
 paint(root);
}
if(!document.getElementById('emomapcss')){const st=document.createElement('style');st.id='emomapcss';st.textContent='.emomapbar{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px}.emomapt{margin:6px 0}.emoLgs{display:flex;gap:14px;flex-wrap:wrap;margin:4px 0 8px;font-size:14px}.emoLg i{display:inline-block;width:14px;height:14px;border-radius:50%;border:3px solid;margin-inline-end:6px;vertical-align:-2px}.emomapwrap{overflow:auto;max-height:74vh;border:1px solid var(--n7);border-radius:14px;background:#fff;margin-top:10px}#emomapSvg{display:block;margin:0 auto;max-width:none;height:auto;user-select:none;-webkit-user-select:none}.mN{cursor:pointer;outline:none;transition:opacity .15s}.mN:focus-visible circle{stroke-width:6}.mN .mL{fill:#09101D;stroke:#fff;stroke-width:5px;paint-order:stroke;font-weight:600}.mN.sel circle{stroke-width:6}.mN.dim{opacity:.28}.mE{stroke:#aab1ba;stroke-width:1.6;opacity:.55}.mE.on{stroke:#09101D;stroke-width:3.2;opacity:1}.mE.dim{opacity:.08}.emoMP{margin:6px 0}#emomapInfo{min-width:0}.emomapgrid{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;margin-top:10px}.emomapgrid .emomapwrap{margin-top:0}.emomapsel{font:inherit;font-size:16px;padding:10px 12px;border:2px solid var(--n6);border-radius:12px;background:#fff;max-width:100%;margin:4px 0 8px}.emomapgrid .emomapwrap{max-height:82vh}';document.head.appendChild(st);}
window.EMOMAP={render:render,label:()=>'🕸️ '+T().map};
}catch(e){try{console.warn('emomap.js',e);}catch(_){}}})();
