/* ---------- helpers ---------- */
const $=id=>document.getElementById(id),main=$('main');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hl=s=>esc(s).replace(/\*(.+?)\*/g,'<b class="hl">$1</b>');
const now=()=>Date.now(),DAY=864e5,uid=()=>now().toString(36)+Math.random().toString(36).slice(2,6);
const day=(t=now())=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const fmtD=t=>new Date(t).toLocaleDateString('nl-NL',{day:'numeric',month:'short'});
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const wc=s=>(String(s).trim().match(/\S+/g)||[]).length,arr=a=>Array.isArray(a)?a:[];
let tT;const toast=m=>{const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),2400)};
const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');

/* ---------- state: maps of small records, each with u = last change, so two devices can be merged ---------- */
const MAPS=['w','k','g','h','p','log','ink','d','m','pf','x','t','l','r'];
const S={st:Object.fromEntries(MAPS.map(k=>[k,{}])),items:new Map()};
let col=null,ai=null,tts=null,dict=null,storeNote='Saved in this browser, on this device only.',ready=false;
const LS='kanttekening.v1';
const merge=(a,b)=>{for(const m of MAPS)for(const [k,v] of Object.entries(b?.[m]||{})){const x=a[m][k];if(!x||(m==='ink'?(v.n||0)>(x.n||0):(v.u||0)>(x.u||0)))a[m][k]={...v}}return a};
try{const o=JSON.parse(localStorage.getItem(LS)||'{}');merge(S.st,o.st);arr(o.items).forEach(i=>S.items.set(i.id,i))}catch(e){}
const saveLocal=()=>{try{localStorage.setItem(LS,JSON.stringify({st:S.st,items:[...S.items.values()]}))}catch(e){}};
const pend={},busyDoc={};
function push(id,get){saveLocal();if(!col||!ready)return;pend[id]=get;if(busyDoc[id])return;
  busyDoc[id]=(async()=>{await new Promise(r=>setTimeout(r,500));while(pend[id]){const g=pend[id];delete pend[id];try{await col.doc(id).set(JSON.parse(JSON.stringify(g())))}catch(e){toast('Not saved to your account yet. It is kept on this device.')}}delete busyDoc[id]})()}
const saveSt=()=>push('state',()=>S.st);
const set=(m,k,v)=>{S.st[m][k]={...S.st[m][k],...v,u:now()};saveSt()};
const put=i=>{i.updated=now();S.items.set(i.id,i);push(i.id,()=>i.kind==='gen'?pack(i):i)};
const del=id=>{S.items.delete(id);saveLocal();col?.doc(id).delete().catch(()=>{})};
const all=k=>[...S.items.values()].filter(i=>i.kind===k).sort((a,b)=>b.created-a.created);
const pf=(k,d)=>S.st.pf[k]?.v??d;
const energy=()=>pf('energy','normaal'),helpL=()=>pf('help','English');
const LEVELS=[[0,'Krabbelaar'],[60,'Kanttekenaar'],[180,'Dagboekschrijver'],[400,'Columnist'],[800,'Essayist'],[1400,'Redacteur'],[2200,'Hoofdredacteur']];
const inkT=()=>Object.values(S.st.ink).reduce((s,x)=>s+(x.n||0),0);
const lvl=n=>LEVELS.filter(l=>n>=l[0]).pop();
function ink(n){const t=day();S.st.ink[t]={n:(S.st.ink[t]?.n||0)+n,u:now()};saveSt();head()}
const head=()=>{const n=inkT();$('inkN').textContent=n;$('lvl').textContent=lvl(n)[1]};
function done(type,label,n=5){set('d',uid(),{t:type,l:label});ink(n)}
const doneToday=()=>Object.values(S.st.d).filter(x=>day(x.u)===day()).sort((a,b)=>a.u-b.u);
const log=(s,l,r)=>set('log',uid(),{s,l,r});

/* ---------- drafts ---------- */
let drafts={};try{drafts=JSON.parse(localStorage.getItem(LS+'.d')||'{}')}catch(e){}
const dval=k=>esc(drafts[k]||''),dset=(k,v)=>{if(v)drafts[k]=v;else delete drafts[k];try{localStorage.setItem(LS+'.d',JSON.stringify(drafts))}catch(e){}};
document.addEventListener('input',e=>{const k=e.target.dataset?.d;if(k){dset(k,e.target.value);const c=$('cnt');if(c&&e.target.tagName==='TEXTAREA')c.textContent=wc(e.target.value)+' woorden'}if(e.target.id==='wSearch')drawWordList()});
const ta=(k,ph,cls='',id='ta')=>`<textarea id="${id}" class="${cls}" data-d="${esc(k)}" placeholder="${esc(ph)}">${dval(k)}</textarea>`;

/* ---------- sound ---------- */
const player=new Audio();let nlVoice=null;
const findVoice=()=>{try{const v=speechSynthesis.getVoices();nlVoice=v.find(x=>/^nl[-_]NL/i.test(x.lang))||v.find(x=>/^nl/i.test(x.lang))||null}catch(e){}};
findVoice();try{speechSynthesis.addEventListener('voiceschanged',findVoice)}catch(e){}
const canSay=()=>!!(tts||nlVoice);
function hush(){player.pause();tts?.stop().catch(()=>{});try{speechSynthesis.cancel()}catch(e){}}
const packs={},loadPack=k=>packs[k]??=fetch(k+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>packs[k]=b).catch(()=>{delete packs[k]});
const urls={};
async function playClip(id,rate=1){const n=id.lastIndexOf('-'),k=id.slice(0,n),i=+id.slice(n+1),o=CLIPS[k],f='words-'+k;if(!(packs[f] instanceof ArrayBuffer))await loadPack(f);if(!packs[f])return toast('The sound did not load. Try again.');const h=new Uint8Array(packs[f],0,3),b=h[0]===73&&h[1]===68&&h[2]===51?packs[f].byteLength-o.at(-1):0;/* skip an ID3 label in front, if a host added one */urls[id]??=URL.createObjectURL(new Blob([packs[f].slice(b+o[i],b+o[i+1])],{type:'audio/mpeg'}));return playSrc(urls[id],rate)}
async function playFile(n,rate){if(!(packs[n] instanceof ArrayBuffer))await loadPack(n);if(!packs[n])return toast('The sound did not load. Try again.');urls[n]??=URL.createObjectURL(new Blob([packs[n]],{type:'audio/mpeg'}));playSrc(urls[n],rate)}
function playSrc(src,rate=1){hush();player.src=src;player.playbackRate=rate;return player.play().catch(e=>{if(e?.name!=='AbortError')toast('The sound did not start. Tap once more.')})}
function say(lines,rate=.9){hush();lines=typeof lines==='string'?[{text:lines}]:lines;
  if(tts){tts.speak(lines.map((l,i)=>({text:l.text.slice(0,1900),voice:l.v==='m'?'rounded':'airy'})),{language:'nl',rate}).catch(e=>{if(e?.code!=='stopped')toast(e?.code==='not_granted'?'Reading aloud is switched off for this page.':'No sound right now. Try again in a moment.')});return}
  if(nlVoice)for(const l of lines){const u=new SpeechSynthesisUtterance(l.text);u.voice=nlVoice;u.lang=nlVoice.lang;u.rate=rate;u.pitch=l.v==='m'?.85:1.1;speechSynthesis.speak(u)}else toast('This device has no Dutch voice.')}
const mic=id=>dict?`<button class="btn" data-a="mic" data-for="${id}">● Spreek</button>`:'';
const micTip=()=>dict?'':'<p class="small mute mt">On your phone: switch to the Dutch keyboard and tap its microphone. If it understands you, so will the examiner.</p>';

/* ---------- Claude ---------- */
const CTX=()=>`You are the quiet companion in Kanttekening, a private Dutch learning app for one adult. Portuguese is their first language and their English is fluent. They are at the end of A2, working through B1 towards B2 on the Staatsexamen NT2, and highly educated: simple Dutch, never childish content. Interests: ${pf('topics','international criminal law, human rights, literature, art, film')}.
How they learn: they remember a route only when they made the turns themselves. So help them notice, choose and repair. Prefer a pointed hint or a contrasting example over a lecture. Keep the mental load low: one idea at a time, short sentences. They can freeze when it feels like a test, so be warm and concrete, never use the word "wrong", never pile up faults.
Explain in: ${helpL()}. Dutch examples stay in Dutch. Use correct, natural Netherlands Dutch.`;
const ask=(p,o={})=>ai?ai.json(CTX()+'\n\n'+p,{cache:false,...o}):Promise.reject({code:'not_granted'});
const aiMsg=e=>({not_granted:'This part needs Claude, and that is switched off for this page.',rate_limited:'Claude needs a short breather. Try again in a few minutes.'}[e?.code]||'That did not work. Your text is still here, so try again in a moment.');
const think=m=>`<p class="lede think mt">${m}</p>`;
const TAGLIST=Object.entries(TAGS).map(([k,v])=>k+' ('+v+')').join(', ');
const FB=`Return only JSON: {"works":["1-2 specific things that work, quoting a few of their Dutch words"],"fixes":[{"before":"their exact words","hint":"a short clue or question that lets them find the repair themselves, without giving it","after":"the repaired words","why":"one short sentence","tag":"one id from the list, or empty"}],"full":"their whole text in natural Dutch, close to their own voice and level","words":[{"nl":"useful word or chunk with article if a noun","en":"","pt":"","ex":"short Dutch example"}],"level":"A2, B1 or B2: your honest estimate for this one text"}
At most 3 fixes, the most useful first; fewer if the text is good. At most 4 words. Tag ids: ${TAGLIST}.`;
let fb=null;
async function feedback(el,text,task,extra=''){
  el.innerHTML=think('Even lezen');
  try{const r=await ask(`${task}\n${extra}\n${FB}\n\nTHEIR TEXT:\n${text.slice(0,5000)}`);
    fb={works:arr(r?.works).map(String).slice(0,3),fixes:arr(r?.fixes).filter(f=>f?.after).slice(0,3),full:String(r?.full||''),words:arr(r?.words).filter(w=>w?.nl).slice(0,4),level:/B2/.test(r?.level)?'B2':/B1/.test(r?.level)?'B1':'A2',exam:arr(r?.exam)};
    fb.fixes.forEach(f=>{if(TAGS[f.tag])set('p',f.tag,{n:(S.st.p[f.tag]?.n||0)+1})});
    el.innerHTML=fbHTML(fb);return fb}
  catch(e){el.innerHTML=`<p class="small mute mt">${esc(aiMsg(e))}</p>`;return null}
}
const fbHTML=f=>{const low=energy()==='laag';return `<div class="card mt">${f.works.length?`<div class="mono acc">Dit werkt</div>${f.works.map(x=>`<p class="se">${esc(x)}</p>`).join('')}`:''}
${f.fixes.length?`<div class="mono acc mt">Kijk hier nog eens</div>${f.fixes.map((x,i)=>`<div style="border-top:1px solid var(--soft);padding:10px 0"><p class="se">“${esc(x.before)}”</p><p class="small">${esc(x.hint)}</p><details ${low?'open':''}><summary class="small">Laat zien</summary><p class="se"><b class="hl">${esc(x.after)}</b></p><p class="small mute">${esc(x.why)}</p>${TAGS[x.tag]?`<button class="link small" data-a="stop" data-id="${esc(x.tag)}">Loop deze route: ${TAGS[x.tag]}</button>`:''}</details></div>`).join('')}`:''}
${f.full?`<details><summary>Hele tekst in natuurlijk Nederlands</summary><p class="se" style="white-space:pre-line">${esc(f.full)}</p>${canSay()?`<button class="btn mt" data-a="sayfull">▶ Luister</button>`:''}</details>`:''}
${f.exam?.length?`<details><summary>Kijk als een examinator</summary><p class="small mute">An estimate from Claude, not an official score.</p>${f.exam.map(x=>`<div class="item"><span><b>${esc(x.part)}</b><span class="small">${esc(x.note)}</span></span><span class="mono">${esc(x.state)}</span></div>`).join('')}</details>`:''}
${f.words.length?`<div class="mono acc mt">Woorden om te houden</div><div class="row" style="margin-top:6px">${f.words.map((w,i)=>`<button class="chip" data-a="keep" data-i="${i}">+ ${esc(w.nl)}</button>`).join('')}</div>`:''}</div>`};
const addWord=(w,from)=>{const nl=String(w.nl).trim();if(all('word').some(x=>x.nl.toLowerCase()===nl.toLowerCase()))return toast('That one is already in your words');put({id:'w'+uid(),kind:'word',nl,en:String(w.en||''),pt:String(w.pt||''),ex:String(w.ex||''),from:from||'',created:now()});ink(1);toast('Kept: '+nl)};

/* ---------- quiz: one question at a time. Kinds: choice, order (ord), tap the slip (slip) ---------- */
let Q=null;
const norm=q=>Array.isArray(q)?{q:q[0],o:shuffle(q.slice(1,-1)),a:q[1],w:q.at(-1),key:q.key}
 :q.slip?slipItem(q):q.o&&!q.ord&&!q.a?{ord:true,h:q.h,en:q.en,a:q.o,o:shuffle(q.o.split(' ')),pick:[],w:q.w||'',key:q.key,lab:q.lab}:q;
function slipItem(q){const m=q.s.match(/^(.*?)\[(.+?)>(.+?)\](.*)$/),tk=[];m[1].trim().split(/\s+/).filter(Boolean).forEach(w=>tk.push([w,0]));tk.push([m[2]+(m[4].match(/^[.,?!:;]+/)?.[0]||''),1]);m[4].replace(/^[.,?!:;]+/,'').trim().split(/\s+/).filter(Boolean).forEach(w=>tk.push([w,0]));
  return {slip:true,tk,a:(m[1]+m[3]+m[4]).replace(/\s+/g,' ').trim(),fix:m[3],w:q.w,tag:q.t,key:q.key,lab:q.lab,q:(m[1]+m[2]+m[4])}}
function quiz(el,qs,o={}){Q={el,qs:qs.map(norm),i:0,ok:0,miss:[],tries:0,n:0,row:0,t0:now(),...o};drawQ()}
function drawQ(){const c=Q.qs[Q.i];if(!c)return endQ();
  const top=Q.until?`<div class="row sp mono mute"><span>${Q.row>2?'★ '+Q.row+' op rij':esc(c.lab||'')}</span><button class="link" data-a="stopq">Stop hier</button></div><div class="meter fuse" role="presentation"><i style="width:${Math.max(0,(Q.until-now())/(Q.until-Q.t0)*100)}%"></i></div>`
   :`<div class="row sp mono mute"><span>${Q.i+1} van ${Q.qs.length}${Q.row>2&&!Q.exam?' · ★ '+Q.row+' op rij':''}</span><span id="clock"></span></div><div class="meter"><i style="width:${Q.i/Q.qs.length*100}%"></i></div>`;
  const ctx=(c.x?`<div class="bite">${esc(c.x)}</div>`:'')+(c.au?`<div class="row mt"><button class="btn pri big" data-a="qplay">▶ Luister</button><button class="btn" data-a="qplay" data-r=".75">Langzaam</button></div>`:'');
  Q.el.innerHTML=top+ctx+
  (c.ord?`<p class="small mt">${c.en?'':'Put the sentence in order. '+esc(c.h)+'.'}</p>${c.en?`<p class="prompt s">${esc(c.en)}</p>`:''}<div class="tiles">${c.pick.map((x,i)=>`<button class="chip on" data-a="unpick" data-i="${i}">${esc(c.o[x])}</button>`).join('')}</div><div class="row">${c.o.map((w,i)=>c.pick.includes(i)?'':`<button class="chip" data-a="pickw" data-i="${i}">${esc(w)}</button>`).join('')}</div>`
  :c.slip?`<p class="small mt">One bit is off. Tap it.</p><div class="slip">${c.tk.map(([w,bad],i)=>`<button data-a="slip" data-i="${i}">${esc(w)}</button>`).join(' ')}</div>`
  :`<p class="prompt s" style="margin:10px 0 4px">${esc(c.q)}</p>${c.o.map((x,i)=>`<button class="opt" data-a="ans" data-i="${i}">${esc(x)}</button>`).join('')}`)+'<div id="qfb"></div>';
  if(c.au){loadPack('words-'+c.au.slice(0,c.au.lastIndexOf('-')));if(Q.i&&!Q.exam)playClip(c.au)}}
function answer(ok,btn){const c=Q.qs[Q.i];if(c.done)return;
  if(Q.find&&!ok){Q.tries++;btn.classList.add('x');btn.disabled=true;$('qfb').innerHTML=`<p class="note"><b class="h">Bijna</b>${Q.tries>1?esc(c.w):'Look at the trails once more. What do the marked words do?'}</p>`;return}
  c.done=1;Q.n++;if(ok&&!(Q.find&&Q.tries))Q.ok++;else if(!ok)Q.miss.push(c);Q.row=ok?Q.row+1:0;Q.tries=0;Q.on?.(c,ok);
  if(Q.exam){Q.i++;return drawQ()}
  if(ok)chime();
  if(c.slip)Q.el.querySelectorAll('.slip button').forEach((b,i)=>{b.disabled=true;if(c.tk[i][1]){b.classList.add('r');b.innerHTML=`<s>${esc(c.tk[i][0])}</s> <b>${esc(c.fix)}</b>`}else if(b===btn)b.classList.add('x')});
  else if(!c.ord)Q.el.querySelectorAll('.opt').forEach(b=>{b.disabled=true;if(b.textContent===c.a)b.classList.add('r');else if(b===btn)b.classList.add('x')});else Q.el.querySelectorAll('.chip').forEach(b=>b.disabled=true);
  const rule=!ok&&Q.rule?`<p class="note"><b class="h">Jouw regel</b>${esc(Q.rule)}</p>`:'',own=!ok&&c.tag&&S.st.g[c.tag]?.rule?`<p class="small mute">Jouw regel: ${esc(S.st.g[c.tag].rule)}</p>`:'';
  const last=Q.until?now()>Q.until:Q.i+1>=Q.qs.length;
  $('qfb').innerHTML=`${rule}<p class="note ${ok?'yes':''}"><b class="h">${ok?YES[Q.n%YES.length]:'Het is'}</b>${c.ord||c.slip&&!ok?esc(c.full||c.a)+' ':''}${c.said?'“'+esc(c.said)+'” ':''}${esc(c.w)}</p>${own}<div class="row"><button class="btn pri" data-a="nextq">${last?'Klaar':'Volgende'}</button>${c.tag&&TAGS[c.tag]&&!ok?`<button class="link small" data-a="stop" data-id="${c.tag}">Loop de route: ${TAGS[c.tag]}</button>`:''}</div>`;$('qfb').scrollIntoView({block:'nearest'})}
const YES=['Ja','Precies','Mooi','Klopt','Raak','Goed gehoord','Zo is het'];YES.splice(5,1);
function endQ(){const q=Q;Q=null;clock(0);hush();q.end(q.ok,q.until?q.n:q.qs.length,q.miss)}
/* a soft two-note sound, only if switched on in the settings */
let actx;function chime(){if(!pf('chime',false))return;try{actx??=new (window.AudioContext||window.webkitAudioContext)();const t=actx.currentTime;[660,990].forEach((f,i)=>{const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=f;o.type='sine';g.gain.setValueAtTime(0,t+i*.09);g.gain.linearRampToValueAtTime(.06,t+i*.09+.02);g.gain.exponentialRampToValueAtTime(.0001,t+i*.09+.35);o.connect(g).connect(actx.destination);o.start(t+i*.09);o.stop(t+i*.09+.4)})}catch(e){}}
let clk;function clock(s,end){clearInterval(clk);if(!s)return;const t=now()+s*1000;const f=()=>{const l=Math.max(0,Math.round((t-now())/1000)),c=$('clock');if(c)c.textContent=mmss(l);if(!l){clearInterval(clk);end?.()}};f();clk=setInterval(f,1000)}
const missHTML=(m,hook)=>m.length?`<h2>Nog eens bekijken</h2>${m.map((c,i)=>`<div style="border-bottom:1px solid var(--soft);padding:12px 0"><p>${esc(c.q||c.en||c.h)}</p><p class="se"><b class="hl">${esc(c.full||c.a)}</b></p><p class="small mute">${esc(c.w)}</p>${hook&&c.key?hookBox(c.key):''}</div>`).join('')}`:'';
const hookBox=(k,ph='My hook: it reminds me of…')=>`<div class="row" style="flex-wrap:nowrap;margin-top:8px"><input type="text" data-hook="${esc(k)}" value="${esc(S.st.h[k]?.t||'')}" placeholder="${esc(ph)}" aria-label="Your memory hook"><button class="btn" data-a="hook">Bewaar</button></div>`;

/* ---------- views ---------- */
let work=false,view='nu';
const H=(a,b,s)=>`<header class="bleed hero" style="--hc:${LOOK[view]?.[0]||'#23489c'}"><div class="wrap"><h1>${a}<br><span class="it">${b}</span></h1><p class="mono">${s}</p></div>${tiles(LOOK[view]?view:'route')}</header>`;
const back=(t='Terug')=>`<button class="link" data-a="back">← ${t}</button>`;
const V={};
function show(html){main.innerHTML=html;scrollTo(0,0)}
function render(){work=false;Q=null;clock(0);hush();V[view]();head()}
/* the menu scrolls sideways; the open section slides to the middle */
function nav(){const bar=document.querySelector('nav.tabs .wrap');bar.querySelectorAll('a').forEach(a=>{const on=a.dataset.v===view;a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');if(on)bar.scrollTo({left:a.offsetLeft-(bar.clientWidth-a.offsetWidth)/2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})})}
function route(){const h=location.hash.slice(1);view=V[h]?h:'nu';nav();render()}
const go=v=>{if(location.hash==='#'+v)route();else location.hash=v};

/* NU: two doors, the learner picks */
const deckCards=(()=>{const o={};for(const [k,d] of Object.entries(DECKS))o[k]=d.w.trim().split('\n').map((l,i)=>{const [nl,en,pt,ex]=l.split('|');return{id:k+'-'+i,deck:k,nl,en,pt,ex,au:k+'-'+i}});return o})();
const cards=()=>[...Object.values(deckCards).flat(),...all('word').map(w=>({...w,deck:'eigen'}))];
const STEP=[0,1,3,7,16,35],due=()=>cards().filter(c=>{const s=S.st.w[c.id];return s&&s.d<=now()});
const fresh=k=>cards().filter(c=>!S.st.w[c.id]&&(!k||c.deck===k));
const nextStops=()=>{const open=GRAM.filter(g=>!S.st.g[g.id]?.rule&&(!g.base||S.st.p[g.id]?.n>2));return open.sort((a,b)=>(S.st.p[b.id]?.n||0)-(S.st.p[a.id]?.n||0)||(S.st.g[b.id]?1:0)-(S.st.g[a.id]?1:0)||GRAM.indexOf(a)-GRAM.indexOf(b))};
const DOORS={
 herhaal:{e:1,t:'Haal je woorden terug',s:()=>due().length+' words are ready to come back',ok:()=>due().length>2,f:()=>{go('woorden');setTimeout(startReview)}},
 straat:{e:1,t:'Red je in een scène',s:()=>{const x=nextScene();return x.t+'. '+x.e},ok:()=>1,f:()=>{go('straat');setTimeout(()=>openScene(nextScene().id))}},
 raad:{e:1,t:'Raad vijf nieuwe woorden',s:()=>'Guess from the sentence. Tapping only.',ok:()=>fresh().length>4,f:()=>{go('woorden');setTimeout(()=>startGuess())}},
 koppel:{e:1,t:'Koppel vijf paren',s:()=>'Quick matching, no clock',ok:()=>1,f:()=>{go('spel');setTimeout(startMatch)}},
 route:{e:1,t:'Vind een regel',s:()=>{const g=nextStops()[0];return g?TAGS[g.id]+'. Two trails, you spot the pattern.':''},ok:()=>nextStops().length,f:()=>openStop(nextStops()[0].id)},
 luister:{e:1,t:'Luister mee',s:()=>'One minute of audio, then a few questions',ok:()=>1,f:()=>openEx('listen',pickEx(LISTEN).id)},
 knm:{e:1,t:'Vijf vragen over Nederland',s:()=>'KNM, a mix of themes',ok:()=>1,f:()=>{go('knm');setTimeout(()=>startKnm(null,5))}},
 lees:{e:2,t:'Lees één tekst',s:()=>'About four minutes, paragraph by paragraph',ok:()=>1,f:()=>openEx('read',pickEx(READ).id)},
 geheugen:{e:2,t:'Leg een geheugenroute',s:()=>'Put five words along a path you know',ok:()=>1,f:()=>openTool('route')},
 dictee:{e:2,t:'Schrijf wat je hoort',s:()=>'Three spoken sentences',ok:()=>1,f:()=>openTool('dictee')},
 blurt:{e:2,t:'Leeg je hoofd',s:()=>'Blurting: write all you remember, then check',ok:()=>1,f:()=>openTool('blurt')},
 zin:{e:2,t:'Maak één zin af',s:()=>'The smallest exam task there is',ok:()=>1,f:()=>openEx('write',Math.floor(Math.random()*8))},
 spreek:{e:2,t:'Zeg het in twintig seconden',s:()=>'One short speaking task',ok:()=>1,f:()=>openEx('speak',Math.floor(Math.random()*6))},
 feynman:{e:3,t:'Leg het uit aan een kind',s:()=>'Feynman: if it gets simple, you own it',ok:()=>1,f:()=>openTool('feynman')},
 stuk:{e:3,t:'Schrijf een echt stuk',s:()=>'150 words at B2, like the exam',ok:()=>1,f:()=>openEx('write',13+Math.floor(Math.random()*3))},
 drie:{e:3,t:'Vertel het drie keer',s:()=>'The same story in 60, 40 and 20 seconds',ok:()=>1,f:()=>openTool('drie')},
 lang:{e:3,t:'Geef een korte presentatie',s:()=>'Two minutes, the long speaking task',ok:()=>1,f:()=>openEx('speak',13+Math.floor(Math.random()*3))}
};
const pickEx=L=>{const seen=k=>Object.values(S.st.log).filter(x=>x.i===k).length;return [...L].sort((a,b)=>seen(a.id)-seen(b.id))[0]};
let turn=0;
function doorPair(){const e={laag:1,normaal:2,vol:3}[energy()],last=new Set(doneToday().map(x=>x.t));
  let p=Object.entries(DOORS).filter(([k,d])=>d.e<=e&&(e<3||d.e>1)&&d.ok()&&!last.has(k)).map(x=>x[0]);if(p.length<2)p=Object.keys(DOORS).filter(k=>DOORS[k].e<=e&&DOORS[k].ok());
  const n=Math.floor(now()/DAY)+doneToday().length*3+turn*2;return [p[n%p.length],p[(n+1)%p.length]]}
const WEEK=[['read','Lezen'],['listen','Luisteren'],['write','Schrijven'],['speak','Spreken'],['knm','KNM']];
const weekDone=k=>Object.values(S.st.log).some(x=>x.s===k&&now()-x.u<7*DAY);
const examLeft=()=>{const d=pf('exam','');if(!d)return null;const n=Math.ceil((new Date(d+'T12:00')-now())/DAY);return n<0?null:n};
V.nu=()=>{const t=doneToday(),pair=doorPair(),want=energy()==='laag'?1:2,h=new Date().getHours(),n=Object.keys(S.st.d).length;
  const rules=GRAM.filter(g=>S.st.g[g.id]?.rule),r=rules.length?rules[new Date().getDate()%rules.length]:null,left=examLeft(),law=lawToday();
  show(`<section class="bleed gracht-hero"><div class="wrap"><p class="mono">${new Date().toLocaleDateString('nl-NL',{weekday:'long',day:'numeric',month:'long'})}</p><h1>${h<6?'Goede':h<12?'Goede':h<18?'Goede':'Goeden'}<br><span class="it">${h<6?'nacht':h<12?'morgen':h<18?'middag':'avond'}</span></h1></div><div class="gracht" id="gracht" tabindex="0" role="img" aria-label="Your canal. ${n} lit windows">${gracht(n)}</div><div class="wrap"><p class="small">${n?`<b>${n}</b> ${n===1?'raam verlicht':'ramen verlicht'}. Everything you finish lights one more. They never go out.`:'Finish one thing and the first window lights up.'}</p></div></section>
  <section class="start"><h2 class="big">Begin gewoon</h2><p class="small mb">A surprise mix: gaps, slips, sounds, tiny exam texts. The line burns down and then it stops by itself.</p><div class="row three">${[[2,'twee'],[5,'vijf'],[10,'tien']].map(([m,l])=>`<button class="go" data-a="mix" data-m="${m}"><b>${m}</b><span>minuten</span></button>`).join('')}</div></section>
  <h2>Of kies een deur <button class="link small" data-a="turn">twee andere</button></h2>
  <div class="seg mb" role="group" aria-label="How much energy is there?">${[['laag','Weinig energie'],['normaal','Gewoon'],['vol','Veel']].map(([k,l])=>`<button data-a="energy" data-k="${k}" class="${energy()===k?'on':''}" aria-pressed="${energy()===k}">${l}</button>`).join('')}</div>
  <div class="doors">${pair.map(k=>`<button class="door" data-a="door" data-k="${k}"><b>${DOORS[k].t}</b><span class="small">${esc(DOORS[k].s())}</span></button>`).join('')}</div>
  <h2>Naar het examen <span class="mono">${left===null?'':left===0?'vandaag':left<15?left+' dagen':Math.round(left/7)+' weken'}</span></h2><p class="small mb">One of each per week keeps every part warm. The order is yours.</p>
  <div class="week">${WEEK.map(([k,l])=>`<button data-a="part" data-k="${k}" class="${weekDone(k)?'on':''}"><span aria-hidden="true">${weekDone(k)?'✓':'○'}</span>${l}</button>`).join('')}</div>${left===null?'<p class="small mt"><button class="link" data-a="stand">Set your exam date</button></p>':''}
  ${law?`<section class="law"><p class="mono">Klein juridisch · alleen even zien</p><p class="se">“${esc(law.ex)}”</p><div id="lawb"><button class="link" data-a="lawshow" data-id="${law.id}">Wat is ${esc(law.nl)}?</button></div></section>`:''}
  ${t.length?`<h2>Vandaag <span class="mono">${t.length>=want?'genoeg voor vandaag':t.length+' van '+want}</span></h2><div class="list">${t.map(x=>`<div class="item"><b>${esc(x.l)}</b><span class="mono mute">${new Date(x.u).toLocaleTimeString('nl-NL',{hour:'2-digit',minute:'2-digit'})}</span></div>`).join('')}</div>${t.length>=want?'<p class="small mute mt">Anything after this is extra. Nothing resets if you skip a day.</p>':''}`:''}
  ${r?`<h2>Een regel van jou <span class="mono">${TAGS[r.id]}</span></h2><p class="prompt">“${esc(S.st.g[r.id].rule)}”</p>`:''}`);
  const g=$('gracht');g.scrollLeft=Math.max(0,g.querySelector('[data-last]')?.getBBox().x*g.querySelector('svg').getBoundingClientRect().height/300-g.clientWidth*.6||0)};

/* ROUTE: find the rule yourself */
const ROUTE=GRAM.filter(g=>!g.base);
function routeSVG(){const W=360,n=ROUTE.length,gap=62,pt=i=>[i%4<2?70+(i%2)*46:104-(i%2)*46,34+i*gap],P=ROUTE.map((g,i)=>pt(i));
  const d=P.map(([x,y],i)=>i?`C${P[i-1][0]} ${P[i-1][1]+34} ${x} ${y-34} ${x} ${y}`:`M${x} ${y}`).join(' ');
  return `<svg class="route" viewBox="0 0 ${W} ${n*gap}" role="group" aria-label="Your grammar route"><path d="${d}" fill="none" stroke="var(--soft)" stroke-width="20" stroke-linecap="round"/><path d="${d}" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="3 6"/>${ROUTE.map((g,i)=>{const [x,y]=P[i],s=S.st.g[g.id],k=s?.rule;return `<g data-a="stop" data-id="${g.id}" tabindex="0" role="button" aria-label="${TAGS[g.id]}${k?', found':''}"><rect x="0" y="${y-28}" width="${W}" height="56" fill="transparent"/><circle cx="${x}" cy="${y}" r="14" fill="${k?'var(--accb)':'var(--paper)'}" stroke="${k?'var(--accb)':'var(--ink)'}" stroke-width="2"/>${k?`<path d="M${x-5} ${y}l4 4 7-8" stroke="#fff" stroke-width="2.5" fill="none"/>`:s?`<circle cx="${x}" cy="${y}" r="5" fill="var(--accb)"/>`:''}<text x="148" y="${y+5}">${TAGS[g.id]}</text><text x="${W-4}" y="${y+5}" text-anchor="end" style="font:12px var(--mono);fill:var(--mute)">${g.lv}</text></g>`}).join('')}</svg>`}
V.route=()=>{const n=nextStops().slice(0,2),f=ROUTE.filter(g=>S.st.g[g.id]?.rule).length;
  show(H('Vind de','weg zelf',f+' van '+ROUTE.length+' regels gevonden')+`<p class="lede mb">No rules handed to you. You see two trails, spot the difference, test it, and write the rule in your own words.</p>
  ${n.length?`<h2>Kies je afslag</h2><div class="doors">${n.map(g=>`<button class="door" data-a="stop" data-id="${g.id}"><b>${TAGS[g.id]}</b><span class="small">${S.st.p[g.id]?.n?'Came up in your own writing':S.st.g[g.id]?'You started this one':g.lv+', about 4 minutes'}</span></button>`).join('')}</div>`:'<p class="prompt">Je hebt de hele kaart zelf getekend.</p>'}
  <h2>Jouw kaart</h2>${routeSVG()}
  <details class="mt"><summary>De basis (A2), als je twijfelt</summary><p class="small mb">You probably know these. One quick test tells you, and a miss sends you to the trail.</p><div class="list">${GRAM.filter(g=>g.base).map(g=>`<button class="item" data-a="proof" data-id="${g.id}"><b>${TAGS[g.id]}</b><span class="mono ${S.st.g[g.id]?.known||S.st.g[g.id]?.rule?'acc':'mute'}">${S.st.g[g.id]?.known||S.st.g[g.id]?.rule?'ken ik':'test me'}</span></button>`).join('')}</div></details>`)};
let G=null;
function openStop(id){const g=GRAM.find(x=>x.id===id);if(!g)return;closeSheet();if(view!=='route'){history.replaceState(null,'','#route');view='route';nav()}
  hush();work=true;G={g,f:FIND[id],step:0};S.st.g[id]?.rule?stopCard():stopFind()}
const trails=f=>`<div class="trails"><div><span class="mono mute">A. ${esc(f.la)}</span>${f.a.map(x=>`<p>${hl(x)}</p>`).join('')}</div><div><span class="mono mute">B. ${esc(f.lb)}</span>${f.b.map(x=>`<p>${hl(x)}</p>`).join('')}</div></div>`;
function stopFind(){show(back('Route')+`<h2 style="margin-top:8px">1. Kijk <span class="mono">wat valt je op?</span></h2>${trails(G.f)}<div id="qz"></div>`);if(!S.st.g[G.g.id])set('g',G.g.id,{st:1});quiz($('qz'),G.f.n,{find:true,end:stopTest})}
function stopTest(){show(back('Route')+`<h2 style="margin-top:8px">2. Test je idee</h2><details><summary>Toon de sporen</summary>${trails(G.f)}</details><div id="qz"></div>`);quiz($('qz'),G.g.x,{end:(ok,n)=>{log('gram',G.g.lv,ok/n);G.sc=ok+' van '+n;stopRule()}})}
function stopRule(){const k='rule:'+G.g.id;show(back('Route')+`<h2 style="margin-top:8px">3. Jouw regel <span class="mono">${G.sc||''}</span></h2><p class="lede mb">How would you explain it to yourself next month? Any language, any words.</p><div class="row mb">${G.f.s.map(s=>`<button class="chip" data-a="starter" data-t="${esc(s)}">${esc(s)}</button>`).join('')}</div>${ta(k,'The verb…')}
  <div class="row mt"><button class="btn pri" data-a="rulesave">Dit is mijn regel</button>${ai?'<button class="btn" data-a="rulecheck">Klopt hij?</button>':''}</div><div id="fb"></div>
  <p class="mt"><button class="link" data-a="rulelazy">Too tired to write: keep what I noticed</button></p>`)}
function stopHook(){show(back('Route')+`<h2 style="margin-top:8px">4. Maak hem van jou</h2><p class="lede mb">One Dutch sentence with this pattern, about something real: your day, a book, a case, a place. That becomes your landmark.</p>${ta('hook:'+G.g.id,G.f.b[0].replace(/\*/g,''))}<div class="row mt"><button class="btn pri" data-a="hooksave">Zet op de kaart</button><button class="btn" data-a="hookcheck">Kijk even mee</button><button class="link" data-a="hookskip">Later</button></div><div id="fb"></div>`)}
function stopCard(){const g=G.g,s=S.st.g[g.id];show(back('Route')+`<div class="card inv mt"><div class="mono mute">${TAGS[g.id]} · jouw regel</div><p class="prompt" style="margin:8px 0">${esc(s.rule)}</p>${s.hook?`<p class="se mute">${esc(s.hook)}</p>`:''}</div>
  <div class="row"><button class="btn pri" data-a="stoptest">Test me opnieuw</button><button class="btn" data-a="stopedit">Pas mijn regel aan</button><button class="btn" data-a="stophook">${s.hook?'Nieuwe zin':'Voeg een zin toe'}</button></div>
  <h2>Vergelijk</h2><details><summary>Hoe leg ik het uit?</summary><p class="se">${esc(g.i)}</p><p class="note"><b class="h">Vanuit het Portugees</b>${esc(g.pt)}</p><p class="small"><s>${esc(g.ex[0])}</s><br><b>${esc(g.ex[1])}</b></p>${g.b?`<p class="note"><b class="h">Wanneer mag het anders</b>${esc(g.b)}</p>`:''}</details>
  <details><summary>Zoek het zelf op in je boeken</summary><p>${G.f.bd?`<b>Basic Dutch</b>, unit ${G.f.bd}.`:'Basic Dutch does not have a unit on this one.'}</p><p><b>Dutch Grammar Course</b> (PDF), from page ${G.f.dg}.</p><p class="small mute">Look for one example that your rule does not explain yet. Then change your rule.</p></details>
  <details><summary>Toon de sporen</summary>${trails(G.f)}</details>`)}

/* EXAMEN */
const SK={read:['Lezen',READ],listen:['Luisteren',LISTEN],write:['Schrijven',WRITE],speak:['Spreken',SPEAK]};
const FACTS={read:'6 texts and 36 multiple-choice questions, in 100 minutes for B2 (110 for B1). The texts are on paper, the questions on screen. You may use the Van Dale Pocketwoordenboek NT2.',listen:'About 40 multiple-choice questions in 90 minutes, with at least 5 recordings and 1 to 3 short films. You get 25 seconds to read each question. You hear everything once. No dictionary.',write:'100 minutes on a computer. B2: 7 or 8 sentence tasks, 1 or 2 short texts and 1 or 2 medium ones. B1: 8 sentences, 2 messages or forms, 2 short texts. Dictionary allowed.',speak:'About 25 minutes, speaking to a computer. B2: 4 answers of 20 seconds, 8 of 30 seconds and 1 of 2 minutes. B1: 8 short and 8 medium answers. No dictionary.'};
const EXTIP={read:['Read the question first, then hunt for the answer in the text.','<b>Toch, echter, maar, juist</b>: the answer is often right after one of these.','A wrong option often repeats words from the text exactly. The right one says it differently.','Stuck after two minutes? Choose, mark it, move on. An empty answer never scores.'],
listen:['Use the 25 seconds: underline who, when or why in the question.','The first number or day you hear is often the trap. Wait for the correction.','Missed one? Let it go at once, the next answer is already coming.','Listen for <b>wel, niet, pas, bijna, nog maar</b>. They turn the meaning around.'],
write:['Do every bullet of the task, even in one short line. A missing point costs more than a small mistake.','Start sentences with something other than ik: a time, a reason, daarom.','B2 shows in your links: hoewel, waardoor, daarentegen, naarmate.','Keep the last five minutes for three checks: verb place, de/het, verb endings.'],
speak:['Start within three seconds with a ready opening: <b>Dat is een goede vraag</b>, or <b>Volgens mij</b>.','One idea plus one because is a complete 20-second answer.','A mistake? Keep going. Repairing once is fine, stopping is what costs points.','For two minutes: say what comes, then two points, then your opinion, then kortom.']};
const KN={zin:'Zin',kort:'Kort',middel:'Middel',lang:'Lang'};
const E={sk:'read',lv:'B1',exam:false};
const exList=sk=>[...SK[sk][1].map((x,i)=>({...x,id:x.id??i})),...all('gen').filter(g=>g.sk===sk)];
V.examen=()=>{const sk=E.sk,L=exList(sk).filter(x=>x.lv===E.lv),lab=sk==='read'||sk==='listen';
  show(H('NT2','examen','B1 en B2<br>vier onderdelen')+`<div class="seg">${Object.entries(SK).map(([k,v])=>`<button data-a="sk" data-k="${k}" class="${k===sk?'on':''}">${v[0]}</button>`).join('')}</div>
  <div class="row mt">${['B1','B2'].map(l=>`<button class="chip ${E.lv===l?'on':''}" data-a="lv" data-k="${l}">${l}</button>`).join('')}<button class="chip ${E.exam?'on':''}" data-a="exmode" aria-pressed="${E.exam}">Examenmodus</button></div>
  <p class="small mute" style="margin-top:8px">${E.exam?'With a clock, one listen, and the answers at the end.':'No clock. You see the answer after each question and can listen again.'}</p>
  <details><summary>Zo gaat het echte examen</summary><p>${FACTS[sk]}</p><p class="small mute">You pass a part with a score of 500 or more, and each part counts on its own. Checked in December 2026.</p><p><a href="https://www.staatsexamensnt2.nl/voorbereiden/hoe-ziet-het-examen-eruit" target="_blank" rel="noopener">Official exam page</a></p></details>
  <details><summary>Vier dingen die punten schelen</summary>${EXTIP[sk].map(x=>`<p class="tip">${x}</p>`).join('')}</details>
  ${lab?`<button class="door wide mt" data-a="game" data-k="${sk==='read'?'bite':'hear'}"><b>${sk==='read'?'Hapjes lezen':'Hapjes luisteren'}</b><span class="small">${sk==='read'?'One tiny text, one question. Five in a row.':'One sentence, one question. Eight in a row.'}</span></button>`:''}
  <h2>Kies er een</h2><div class="list">${L.map(x=>{const d=Object.values(S.st.log).filter(l=>l.i===(lab?x.id:sk+x.id)).length;return `<button class="item" data-a="ex" data-sk="${sk}" data-id="${esc(x.id)}"><span><b>${esc(x.t||x.p.split('\n')[0])}</b>${lab?`<span class="small mute">${x.q.length} vragen${x.kind?', gemaakt door Claude':''}</span>`:''}</span><span class="mono ${d?'acc':'mute'}">${d?'gedaan':lab?'':KN[x.k]}</span></button>`}).join('')}</div>
  ${ai&&lab?`<h2>Nieuwe ${sk==='read'?'tekst':'opname'}</h2><p class="small mb">About anything you like, at ${E.lv}.</p><input type="text" id="topic" data-d="topic" value="${dval('topic')}" placeholder="a film, a trial, your neighbourhood…"><button class="btn pri mt" data-a="gen">Maak er een</button><div id="fb"></div>`:''}`)};
let X=null;
function openEx(sk,id){E.sk=sk;const x=exList(sk).find(e=>String(e.id)===String(id));if(!x)return;E.lv=x.lv;if(view!=='examen'){history.replaceState(null,'','#examen');view='examen';nav()}hush();work=true;X={sk,x,plays:0};
  if(sk==='read'){show(back('Examen')+`<h2 style="margin-top:8px">${esc(x.t)} <span class="mono">${x.lv}</span></h2><div class="text" id="rt"></div><div id="qz"></div>`);if(E.exam){$('rt').innerHTML=gloss(x.x);runEx(x.q.length*165)}else{X.par=1;readStep()}}
  else if(sk==='listen'){show(back('Examen')+`<h2 style="margin-top:8px">${esc(x.t)} <span class="mono">${x.lv}</span></h2><div class="row mb"><button class="btn pri" data-a="play" data-r="1">▶ Speel af</button>${E.exam?'':'<button class="btn" data-a="play" data-r=".8">Langzamer</button><button class="btn" data-a="pause">Stop</button>'}</div>${E.exam?'':`<details class="mb"><summary>Lees mee</summary><div class="text">${esc(x.d.map(l=>(l[0]==='m'?'– ':'• ')+l[1]).join('\n'))}</div></details>`}<div id="qz"></div>`);runEx(x.q.length*60)}
  else{const sp=sk==='speak',k=sk+x.id;show(back('Examen')+`<div class="row sp mt mono mute"><span>${SK[sk][0]} · ${x.lv} · ${KN[x.k]}</span><span id="clock"></span></div><p class="prompt s" style="margin:10px 0 14px">${esc(x.p)}</p>${sp?`<div class="row mb"><button class="btn" data-a="timer" data-s="${x.s}">Start ${x.s} seconden</button>${mic('ta')}${canSay()?`<button class="btn" data-a="sayp">▶ Hoor de vraag</button>`:''}</div>`:E.exam?`<button class="btn mb" data-a="timer" data-s="${{zin:150,kort:900,middel:1800}[x.k]}">Start de klok</button>`:''}<details class="mb"><summary class="small">Bouwstenen om te lenen</summary><div class="row">${MODEL[sk]?.[x.id]?.k.map(f=>`<button class="chip" data-a="starter" data-t="${esc(f)} ">${esc(f)}</button>`).join('')||''}</div></details>${ta(k,sp?'What you said, spoken or typed. It does not have to be complete.':'Begin maar. Het mag lelijk zijn.',x.k==='middel'||x.k==='lang'?'big':'')}<div class="row sp mt"><span class="mono mute" id="cnt">${wc(drafts[k]||'')} woorden</span><button class="btn pri" data-a="check">Kijk mee</button></div>${sp?micTip():''}<div id="fb"></div>`)}}
/* words from the piles and the legal list can be tapped inside a text */
const GL=(()=>{const m=new Map();for(const c of [...Object.values(deckCards).flat(),...LAW]){const w=c.nl.replace(/^(de|het|zich|een) /,'').toLowerCase();if(!w.includes(' ')&&w.length>4)m.set(w,c)}return m})();
const glFind=w=>{w=w.toLowerCase();return GL.get(w)||GL.get(w.replace(/en$/,''))||GL.get(w.replace(/s$/,''))||GL.get(w.replace(/e$/,''))};
const gloss=t=>String(t).split(/(\p{L}+)/u).map((w,i)=>{const c=i%2&&glFind(w);return c?`<button class="gl" data-a="gloss" data-id="${c.id}">${esc(w)}</button>`:esc(w)}).join('');
function readStep(){const p=X.x.x.split('\n\n'),n=X.par;$('rt').innerHTML=p.slice(0,n).map(gloss).join('\n\n');
  if(n<p.length)$('qz').innerHTML=`<div class="row sp"><button class="btn pri" data-a="nextpar">Volgende alinea</button><button class="link small" data-a="allpar">Hele tekst</button></div><p class="small mute mt">${n} van ${p.length}. Before you go on: what was this part about, in three words? Underlined words can be tapped.</p>`;else runEx(X.x.q.length*165)}
function runEx(sec){const x=X.x,sk=X.sk;quiz($('qz'),x.q,{exam:E.exam,end:(ok,n,miss)=>{set('log',uid(),{s:sk,l:x.lv,r:ok/n,i:x.id});done(sk==='read'?'lees':'luister',x.t,8);hush();
  $('qz').innerHTML=`<p class="prompt">${ok} van ${n}. ${ok===n?'Alles gevonden.':ok/n>=.6?'Goed op weg.':'De tekst is nu van jou. Morgen lees je hem anders.'}</p>${missHTML(miss)}<h2>Welke zin hou je?</h2><p class="small mb">Pick one word or sentence from this text that was yours to discover.</p><div class="row" style="flex-wrap:nowrap"><input type="text" id="keepIn" placeholder="een woord of zin" aria-label="Word or sentence to keep"><button class="btn" data-a="keeptext">Bewaar</button></div><div class="row mt"><button class="btn pri" data-a="back">Klaar</button></div>`;$('qz').scrollIntoView()}});if(E.exam)clock(sec,()=>{if(Q){Q.miss.push(...Q.qs.slice(Q.i));Q.i=Q.qs.length;drawQ()}})}

/* KNM */
const MISS={werk:'Find one vacancy that makes you curious. Which three things do they ask for?',omgang:'Ask someone Dutch which habit of theirs surprises foreigners the most.',wonen:'Find out on which day the paper is collected in your street.',zorg:'Look up the number of your out-of-hours GP service and put it in your phone.',geschiedenis:'Find one place near you with a trace of the Second World War or of slavery. A plaque counts.',instanties:'Open a real letter or message from the municipality. Which word do you not know yet?',staat:'Find out who the mayor of your town is, and how a mayor gets the job.',onderwijs:'Ask someone which school route they took: vmbo, havo or vwo, and what came next.'};
const kq=(t,i)=>{const q=[...t.q[i]];q.key='k:'+t.id+'-'+i;return q},kst=k=>S.st.k[k.slice(2)];
V.knm=()=>{const tot=KNM.reduce((s,t)=>s+t.q.length,0),ok=Object.values(S.st.k).filter(x=>x.ok).length;
  show(H('Hoe werkt','Nederland?','KNM<br>'+ok+' van '+tot+' goed')+`<div class="doors"><button class="door" data-a="knm" data-n="5"><b>Vijf vragen</b><span class="small">What you have not seen or missed comes first</span></button><button class="door" data-a="knm" data-n="40"><b>Proefexamen</b><span class="small">40 questions, 45 minutes, answers at the end</span></button></div>
  <h2>Acht thema’s</h2><div class="list">${KNM.map(t=>{const n=t.q.filter((q,i)=>S.st.k[t.id+'-'+i]?.ok).length;return `<button class="item" data-a="theme" data-id="${t.id}"><span><b>${t.t}</b><span class="small mute">${t.e}</span><span class="meter" style="display:block"><i style="width:${n/t.q.length*100}%"></i></span></span><span class="mono">${n}/${t.q.length}</span></button>`}).join('')}</div>
  <details><summary>Over het echte examen</summary><p>KNM takes 45 minutes on a computer. You get questions per theme. DUO does not publish the number of questions or the pass mark, so 40 questions here is a common estimate.</p><p class="small mute">These questions follow the official end terms that apply since 1 July 2025. Rules and amounts change, so check DUO before your exam.</p><p><a href="https://www.inburgeren.nl/examen-doen/inhoud-kennisexamens.jsp" target="_blank" rel="noopener">Official KNM page</a></p></details>`)};
function openTheme(id){const t=KNM.find(x=>x.id===id),m=S.st.m[id];work=true;show(back('KNM')+`<h2 style="margin-top:8px">${t.t}</h2><button class="btn pri" data-a="knm" data-n="${t.q.length}" data-id="${id}">Start ${t.q.length} vragen</button>
  <h2>Zoek het zelf uit <span class="mono">${m?.t?'gevonden':'in het echt'}</span></h2><p class="lede mb">${MISS[id]}</p><textarea id="ta" data-d="m:${id}" placeholder="What I found">${esc(drafts['m:'+id]??m?.t??'')}</textarea><button class="btn mt" data-a="mission" data-id="${id}">Bewaar mijn vondst</button>`)}
function startKnm(id,n){work=true;let p=(id?[KNM.find(t=>t.id===id)]:KNM).map(t=>shuffle(t.q.map((_,i)=>kq(t,i))));const exam=n===40;
  let qs=exam?shuffle(p.flatMap(x=>x.slice(0,5))):shuffle(p.flat()).sort((a,b)=>{const r=k=>{const s=kst(k.key);return !s?1:s.ok?2:0};return r(a)-r(b)}).slice(0,n);if(!exam)qs=shuffle(qs);
  show(back('KNM')+`<div class="mt" id="qz"></div>`);
  quiz($('qz'),qs,{exam,on:(c,ok)=>set('k',c.key.slice(2),{ok:ok?1:0}),end:(ok,n,miss)=>{log('knm','B1',ok/n);done('knm',exam?'KNM-proefexamen':'KNM, '+n+' vragen',exam?20:5);
   $('qz').innerHTML=`<p class="prompt">${ok} van ${n} goed.</p>${miss.length?'<p class="small mute mt">Make a hook for the ones you want to keep: a person, a street, a story. You will see it next time.</p>':''}${missHTML(miss,true)}<div class="row mt"><button class="btn pri" data-a="back">Klaar</button></div>`;scrollTo(0,0)}});
  if(exam)clock(2700,()=>{if(Q){Q.miss.push(...Q.qs.slice(Q.i));Q.i=Q.qs.length;drawQ()}})}

/* WOORDEN */
let wDeck='';
V.woorden=()=>{const d=due().length,own=all('word');
  show(H('Woorden','met haakjes',Object.keys(S.st.w).length+' ontmoet<br>'+Object.values(S.st.w).filter(x=>x.b>=4).length+' blijven zitten')+`<div class="doors"><button class="door" data-a="review" ${d?'':'disabled'}><b>Herhaal ${d||''}</b><span class="small">${d?'Ready to come back to you':'Nothing is due. Guess some new ones first.'}</span></button><button class="door" data-a="guess"><b>Raad nieuwe</b><span class="small">You guess the meaning before you see it</span></button></div>
  <h2>Een woord dat je tegenkwam</h2><p class="small mb">From the street, a letter, a conversation. Where you met it is your hook.</p><input type="text" id="nw" data-d="nw" value="${dval('nw')}" placeholder="Het woord" autocapitalize="off" autocomplete="off"><input type="text" id="nwf" data-d="nwf" value="${dval('nwf')}" placeholder="Where did you meet it?" style="margin-top:8px"><div class="row mt"><button class="btn pri" data-a="addword">${ai?'Zoek op en bewaar':'Bewaar'}</button></div><div id="fb"></div>
  <h2>Stapels</h2><div class="list">${Object.entries(DECKS).map(([k,v])=>{const c=deckCards[k],n=c.filter(x=>S.st.w[x.id]).length;return `<button class="item" data-a="guess" data-k="${k}"><span><b>${v.t}</b><span class="small mute">${v.s}</span></span><span class="mono">${n}/${c.length}</span></button>`}).join('')}</div>
  <div class="list" style="border-top:0"><button class="item" data-a="laws"><span><b>Klein juridisch</b><span class="small mute">Legal Dutch, only to recognise. No test.</span></span><span class="mono">${Object.keys(S.st.l).length}/${LAW.length}</span></button></div>
  <h2>Zoek <span class="mono">${own.length} van jou</span></h2><input type="text" id="wSearch" placeholder="Nederlands, English, português"><div class="list mt" id="wl"></div>`);drawWordList()};
function drawWordList(){const el=$('wl');if(!el)return;const q=($('wSearch').value||'').toLowerCase().trim();const L=(q?cards().filter(c=>(c.nl+' '+c.en+' '+c.pt).toLowerCase().includes(q)):all('word').map(w=>({...w,deck:'eigen'}))).slice(0,40);
  el.innerHTML=L.length?L.map(c=>`<button class="item" data-a="word" data-id="${esc(c.id)}"><span><b>${esc(c.nl)}</b><span class="x">${esc(c.en)}</span></span><span class="mono acc">${'●'.repeat(S.st.w[c.id]?.b||0)}</span></button>`).join(''):`<p class="mute" style="padding:12px 0">${q?'Niets gevonden.':'Words you add yourself appear here.'}</p>`}
const playC=c=>c.au?`<button class="btn" data-a="wplay" data-id="${esc(c.id)}">▶ Luister</button>`:canSay()?`<button class="btn" data-a="wplay" data-id="${esc(c.id)}">▶ Luister</button>`:'';
const wordCard=c=>`<p class="big-w">${esc(c.nl)}</p><p class="mt">${esc(c.en)}${c.pt?` <span class="mute">· ${esc(c.pt)}</span>`:''}</p>${c.ex?`<p class="se mt">${esc(c.ex)}</p>`:''}${c.from?`<p class="small mute mt">Ontmoet: ${esc(c.from)}</p>`:''}`;
let R=null;
const grade=(c,ok)=>{const b=Math.max(0,Math.min(5,ok?(S.st.w[c.id]?.b||0)+1:Math.min(1,(S.st.w[c.id]?.b||0)-1)));set('w',c.id,{b,d:now()+(ok?STEP[b]*DAY-6*36e5:6e5)})};
function startGuess(k=''){const f=k==='eigen'?[]:shuffle(fresh(k||undefined).filter(c=>c.deck!=='eigen'));let L=f.slice(0,5);if(!k&&f.length){const dk=f[0].deck;L=f.filter(c=>c.deck===dk).slice(0,5)}if(!L.length)return toast('You have met every word in this pile');work=true;R={m:'g',L,i:0};drawR()}
function startReview(){const L=shuffle(due()).slice(0,12);if(!L.length)return toast('Nothing is due right now');work=true;R={m:'r',L,i:0,n:0};drawR()}
function drawR(){const c=R.L[R.i];if(!c){done(R.m==='g'?'raad':'herhaal',R.L.length+' woorden '+(R.m==='g'?'geraden':'herhaald'),R.L.length);const n=R.L.length;R=null;show(back('Woorden')+`<p class="prompt mt">${n} woorden verder.</p><p class="lede mute">They come back just before you would forget them.</p><button class="btn pri mt" data-a="back">Klaar</button>`);return}
  if(c.au)loadPack('words-'+c.deck);const top=back('Woorden')+`<div class="mono mute mt">${R.i+1} van ${R.L.length}${R.m==='g'?' · '+DECKS[c.deck].t:''}</div>`,hook=S.st.h['w:'+c.id]?.t||'';
  if(R.m==='g'){const o=shuffle([c,...shuffle(deckCards[c.deck].filter(x=>x!==c&&x.en!==c.en)).slice(0,2)]);show(top+`<div class="card mt"><p class="big-w">${esc(c.nl)}</p><p class="se mt">${esc(c.ex)}</p></div><p class="small">What could it mean here?</p>${o.map(x=>`<button class="opt" data-a="gopt" data-ok="${x===c?1:0}">${esc(x.en)}</button>`).join('')}<div id="fb"></div>`)}
  else show(top+`<div class="card mt"><p class="prompt">${esc(c.en)}</p>${c.pt?`<p class="mute">${esc(c.pt)}</p>`:''}${hook?`<details><summary class="small">Mijn haakje</summary><p class="se">${esc(hook)}</p></details>`:''}</div><p class="small mb">Say it in Dutch, out loud if you can.</p><div id="fb"><button class="btn pri" data-a="reveal">Laat zien</button></div>`)}
function dehet(){const L=shuffle(cards().filter(c=>/^(de|het) \S+$/.test(c.nl)||/^(de|het) \S+ /.test(c.nl)&&c.kind)).slice(0,10);work=true;show(back('Woorden')+'<div class="mt" id="qz"></div>');
  quiz($('qz'),L.map(c=>{const a=c.nl.split(' ')[0],n=c.nl.slice(a.length+1);return ['… '+n,a,a==='de'?'het':'de',c.nl+': '+c.en+'.'+(/ing\b/.test(n)?' Words in -ing take de.':/heid\b/.test(n)?' Words in -heid take de.':'')]}),{end:(ok,n,m)=>{log('gram','A2',ok/n);done('dehet','De of het',3);$('qz').innerHTML=`<p class="prompt">${ok} van ${n}.</p>${missHTML(m)}<button class="btn pri mt" data-a="back">Klaar</button>`}})}

/* KLAD */
V.klad=()=>{const L=all('piece');show(back('Atelier')+H('In het','klad','Mix talen.<br>Niemand leest mee.')+`<p class="lede mb">Write what is in your head. Where the Dutch stops, carry on em português or in English.</p>${ta('klad','Vandaag heb ik… e depois eu quis… but I don’t know how to say…','big')}<div class="row sp mt"><span class="mono mute" id="cnt">${wc(drafts.klad||'')} woorden</span><div class="row">${mic('ta')}<button class="btn pri" data-a="klad">${ai?'Vul mijn gaten':'Bewaar en kijk mee'}</button></div></div>${micTip()}<div id="fb"></div>
  <h2>Eerder <span class="mono">${L.length}</span></h2><div class="list">${L.slice(0,60).map(p=>`<details style="border-bottom:1px solid var(--soft)"><summary style="text-decoration:none"><span class="mono mute" style="margin-right:10px">${esc(fmtD(p.created))}</span>${esc(p.text.slice(0,46))}</summary><p class="se" style="white-space:pre-line">${esc(p.text)}</p>${p.fb?fbHTML({...p.fb,words:[]}):''}<button class="link small" data-a="delp" data-id="${esc(p.id)}">Verwijder</button></details>`).join('')||'<p class="mute" style="padding:12px 0">Your texts are kept here, so you can see your Dutch change.</p>'}</div>`)};

/* PRAAT */
let T=null;
V.praat=()=>{T=null;return go('straat');show(H('Praat','maar raak','Fouten zijn<br>onderdeel van het gesprek')+(ai?'':'<p class="note">Conversations need Claude, and that is not available in this view.</p>')+`<div class="list">${SCENES.map(s=>`<button class="item" data-a="scene" data-id="${s.id}" ${ai?'':'disabled'}><span><b>${s.t}</b><span class="small mute">${s.e}</span></span><span class="mono acc">start</span></button>`).join('')}</div>`)};
function drawTalk(){show(back('Praat')+`<h2 style="margin-top:8px">${T.s.t}</h2><div class="row">${['A2','B1','B2'].map(l=>`<button class="chip ${T.lv===l?'on':''}" data-a="tlv" data-k="${l}">${l}</button>`).join('')}</div><div class="chat" id="chat"></div>${ta('talk','Zeg iets terug…')}<div class="row sp mt"><div class="row">${mic('ta')}<button class="btn" data-a="tdone">Klaar, kijk mee</button></div><button class="btn pri" data-a="send">Stuur</button></div>${micTip()}<div id="fb"></div>`);drawChat()}
function drawChat(){$('chat').innerHTML=T.m.map((m,i)=>m.role==='user'?`<div class="msg me">${esc(m.content)}</div>`:`<div class="msg them">${esc(m.content)}<div class="row" style="margin-top:4px">${canSay()?`<button class="link small" data-a="saym" data-i="${i}">Luister</button>`:''}<button class="link small" data-a="tr" data-i="${i}">${m.tr?'':'Wat betekent dit?'}</button></div>${m.tr?`<p class="small mute" style="font-family:var(--sans)">${esc(m.tr)}</p>`:''}</div>`).join('')}

/* STAND + settings */
function openSheet(){const L=Object.values(S.st.log).sort((a,b)=>b.u-a.u),n=inkT(),nx=LEVELS.find(l=>l[0]>n),pt=Object.entries(S.st.p).filter(x=>TAGS[x[0]]).sort((a,b)=>b[1].n-a[1].n).slice(0,4);
  const bar=(l,k)=>{const x=L.filter(y=>y.s===k).slice(0,6),r=x.length?x.reduce((s,y)=>s+y.r,0)/x.length:0,b2=x.filter(y=>y.l==='B2').length;return `<div class="bar"><b>${l}</b><div class="meter"><i style="width:${r*100}%"></i></div><span class="mono mute">${x.length?Math.round(r*100)+'%'+(b2?' · B2':''):'nog niets'}</span></div>`};
  const lv=k=>{const n=L.filter(y=>y.s===k).length;return `<div class="bar"><b>${SK[k][0]}</b><div class="meter"><i style="width:${Math.min(100,n*5)}%"></i></div><span class="mono mute">${n?n+'× gedaan':'nog niets'}</span></div>`};
  $('pane').innerHTML=`<div class="row sp"><p class="prompt">${n} inkt, ${lvl(n)[1]}</p><button class="btn" data-a="close">Sluit</button></div><p class="small mute">${nx?(nx[0]-n)+' to '+nx[1]+'. Ink never leaks away here.':'Top of the masthead.'}</p>
  <h2>Waar je staat</h2>${bar('Lezen','read')}${bar('Luisteren','listen')}${lv('write')}${lv('speak')}${bar('Regels','gram')}${bar('KNM','knm')}<p class="small mute mt">Reading, listening, rules and KNM: average of your last six rounds. Writing and speaking: how often you did it. When B2 reading and listening stay above 75%, try the official practice exams.</p>
  ${pt.length?`<h2>Dit komt vaak terug</h2><div class="list">${pt.map(([k,v])=>`<button class="item" data-a="stop" data-id="${k}"><b>${TAGS[k]}</b><span class="mono">${v.n}×</span></button>`).join('')}</div>`:''}
  <h2>Instellingen</h2><label class="small" for="exdate">My exam date (or my best guess)</label><input type="date" id="exdate" value="${esc(pf('exam',''))}">
  <p class="small mt">Licht of donker</p><div class="seg">${[['auto','Automatisch'],['light','Licht'],['dark','Donker']].map(([k,l])=>`<button data-a="theme2" data-k="${k}" class="${pf('theme','auto')===k?'on':''}">${l}</button>`).join('')}</div>
  <div class="row mt"><button class="chip ${pf('chime',false)?'on':''}" data-a="chime" aria-pressed="${pf('chime',false)}">Geluidje bij goed</button></div>
  ${ai?`<label class="small" for="help" style="display:block;margin-top:12px">Claude explains things in</label><select id="help">${['English','Português (Brasil)','Eenvoudig Nederlands'].map(o=>`<option ${helpL()===o?'selected':''}>${o}</option>`).join('')}</select><label class="small" for="topics" style="display:block;margin-top:12px">Topics for new texts and talks</label><input type="text" id="topics" value="${esc(pf('topics','international criminal law, human rights, literature, art, film'))}">`:''}<button class="btn pri mt" data-a="savepf">Bewaar</button>
  <h2>Kopie van je voortgang</h2><p class="small mb">Your work lives in this browser. Save a copy now and then, or use it to move to another phone or computer. Opening a copy adds to what is here, it never deletes.</p><div class="row"><button class="btn" data-a="exportf">Bewaar een kopie</button><label class="btn" for="impf">Open een kopie</label><input type="file" id="impf" accept=".json,application/json" hidden></div>
  <details><summary class="small">Liever knippen en plakken?</summary><textarea id="cptxt" aria-label="Your copy as text" placeholder="Paste a copy here, or tap Maak tekst"></textarea><div class="row mt"><button class="btn" data-a="cpmake">Maak tekst</button><button class="btn" data-a="cpload">Laad deze tekst</button></div></details>
  <p class="small mute mt">${storeNote} The recordings are computer voices with a slightly Flemish accent.</p>`;$('sheet').classList.add('on')}
const theme=()=>{const t=pf('theme','auto');t==='auto'?delete document.documentElement.dataset.theme:document.documentElement.dataset.theme=t};
const copyText=()=>JSON.stringify({kanttekening:1,st:S.st,items:[...S.items.values()].map(i=>i.kind==='gen'?pack(i):i)});
function loadCopy(t){try{const o=JSON.parse(t);if(!o||typeof o.st!=='object')throw 0;merge(S.st,o.st);arr(o.items).forEach(i=>{if(i?.id&&(!S.items.has(i.id)||(S.items.get(i.id).updated||0)<(i.updated||0))){S.items.set(i.id,unpack(i));push(i.id,()=>i.kind==='gen'?pack(i):i)}});saveSt();theme();closeSheet();route();toast('Your copy is added')}catch(e){toast('That does not look like a copy from this app')}}
document.addEventListener('change',e=>{if(e.target.id==='impf'&&e.target.files[0])e.target.files[0].text().then(loadCopy)});
const closeSheet=()=>$('sheet').classList.remove('on');

/* ---------- actions ---------- */
const val=(id='ta')=>($(id)?.value||'').trim();
const A={
 stand:openSheet,close:closeSheet,back(b){view==='klad'?go('atelier'):render()},turn(){turn++;V.nu()},energy(b){set('pf','energy',{v:b.dataset.k});turn=0;V.nu()},door(b){DOORS[b.dataset.k].f()},
 savepf(){if($('help')){set('pf','help',{v:$('help').value});set('pf','topics',{v:val('topics')})}set('pf','exam',{v:$('exdate').value});closeSheet();toast('Bewaard');if(!work)V[view]()},
 theme2(b){set('pf','theme',{v:b.dataset.k});theme();openSheet()},chime(){set('pf','chime',{v:!pf('chime',false)});chime();openSheet()},
 exportf(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([copyText()],{type:'application/json'}));a.download='kanttekening-'+day()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4e3)},
 cpmake(){const t=$('cptxt');t.value=copyText();t.select();navigator.clipboard?.writeText(t.value).then(()=>toast('Copied')).catch(()=>{})},cpload(){loadCopy($('cptxt').value)},
 ans(b){const c=Q.qs[Q.i];answer(c.o[+b.dataset.i]===c.a,b)},nextq(){if(Q.until&&now()>Q.until)return endQ();Q.i++;drawQ()},stopq(){if(Q)endQ()},qplay(b){const c=Q.qs[Q.i];playClip(c.au,+(b.dataset.r||1))},slip(b){const c=Q.qs[Q.i];answer(!!c.tk[+b.dataset.i][1],b)},
 pickw(b){const c=Q.qs[Q.i];c.pick.push(+b.dataset.i);drawQ();if(c.pick.length===c.o.length)answer(c.pick.map(i=>c.o[i]).join(' ')===c.a)},unpick(b){Q.qs[Q.i].pick.splice(+b.dataset.i,1);drawQ()},
 hook(b){const i=b.previousElementSibling;set('h',i.dataset.hook,{t:i.value.trim()});b.textContent='Bewaard';ink(1)},
 stop(b){openStop(b.dataset.id)},starter(b){const t=$('ta');t.value=(t.value?t.value.trimEnd()+'\n':'')+b.dataset.t.replace('…','');t.dispatchEvent(new Event('input',{bubbles:true}));t.focus()},
 rulesave(){const r=val();if(!r)return toast('One half sentence is enough');const first=!S.st.g[G.g.id]?.rule;set('g',G.g.id,{rule:r});dset('rule:'+G.g.id);if(first)done('route','Regel gevonden: '+TAGS[G.g.id],10);energy()==='laag'?stopCard():stopHook()},
 rulelazy(){const r=G.f.n.map(q=>q[1]).join('. ')+'.';$('ta').value=r;A.rulesave()},
 async rulecheck(){const r=val();if(!r)return toast('Write your idea first');const el=$('fb');el.innerHTML=think('Even testen');try{const x=await ask(`They looked at example sentences about "${TAGS[G.g.id]}" and wrote their own rule. For you only, the usual explanation: ${G.g.i}\nTheir rule: "${r.slice(0,800)}"\nDoes it hold? If it is incomplete, do not state the full rule: show one Dutch sentence it does not explain yet and ask what happens there. Spelling and language of the rule do not matter.\nReturn only JSON {"verdict":"holds" or "almost" or "look again","note":"max 2 short sentences","sentence":"one Dutch sentence to test it on"}`);el.innerHTML=`<p class="note"><b class="h">${x.verdict==='holds'?'Hij klopt':x.verdict==='almost'?'Bijna rond':'Kijk nog eens'}</b>${esc(x.note)}</p><p class="se">${esc(x.sentence)}</p>`}catch(e){el.innerHTML=`<p class="small mute mt">${esc(aiMsg(e))}</p>`}},
 hooksave(){const h=val();if(h){set('g',G.g.id,{hook:h});dset('hook:'+G.g.id);ink(3)}stopCard()},hookskip(){stopCard()},hookcheck(){const t=val();if(t&&!ai)$('fb').innerHTML=selfFb(t,null,'hook',true);else if(t)feedback($('fb'),t,`They wrote one own sentence to practise: ${TAGS[G.g.id]}. Look at that pattern first.`)},
 stoptest(){stopTestAgain()},stopedit(){dset('rule:'+G.g.id,S.st.g[G.g.id].rule);G.sc='';stopRule()},stophook(){stopHook()},
 nextpar(){X.par++;readStep()},allpar(){X.par=99;readStep()},gloss(b){const id=b.dataset.id,c=LAW.find(l=>l.id===id)||cards().find(x=>x.id===id);toast(c.nl+': '+c.en);if(!id.startsWith('law')&&!S.st.w[id])set('w',id,{b:0,d:now()});else if(id.startsWith('law'))seeLaw(id)},
 proof(b){const g=GRAM.find(x=>x.id===b.dataset.id);G={g,f:FIND[g.id]};work=true;show(back('Route')+`<h2 style="margin-top:8px">${TAGS[g.id]}</h2><div id="qz"></div>`);quiz($('qz'),g.x,{end:(ok,n)=>{if(ok>=n-1){set('g',g.id,{known:1});done('route','Bewezen: '+TAGS[g.id],5);$('qz').innerHTML=`<p class="prompt">${ok} van ${n}. Die ken je al.</p><button class="btn pri mt" data-a="back">Terug naar de kaart</button>`}else stopFind()}})},
 sk(b){E.sk=b.dataset.k;V.examen()},lv(b){E.lv=b.dataset.k;V.examen()},exmode(){E.exam=!E.exam;V.examen()},ex(b){openEx(b.dataset.sk,b.dataset.id)},
 play(b){if(E.exam&&X.plays)return toast('In exam mode you hear it once');X.plays++;const r=+b.dataset.r;X.x.kind?say(X.x.d.map(l=>({text:l[1],v:l[0]})),r*.95):playFile(X.x.id,r);if(E.exam)b.disabled=true},pause:hush,
 timer(b){clock(+b.dataset.s,()=>toast('Tijd. Rond je zin af.'))},sayp(){say(X.x.p)},sayfull(){if(fb)say(fb.full)},
 async check(b){const t=val(),{sk,x}=X,k=sk+x.id;if(!t)return toast('One sentence is enough to start');b.disabled=true;const p={id:'p'+uid(),kind:'piece',text:t,task:x.p,sk,created:now()};put(p);
  if(ai){const f=await feedback($('fb'),t,`Exam practice, ${SK[sk][0]} at ${x.lv}. The task:\n${x.p}`,`${sk==='speak'?`This is a transcript of speech (target ${x.s} seconds). Ignore punctuation, capitals and likely transcription slips.`:''}\nAlso add "exam": 4 objects {"part":"Opdracht | Duidelijkheid | Grammatica | Woorden","state":"goed | bijna | nog niet","note":"one short sentence"} judged against ${x.lv}.`);if(!f){b.disabled=false;return}p.fb=f;put(p);set('log',uid(),{s:sk,l:x.lv,r:{A2:.4,B1:.7,B2:1}[f.level],e:f.level,i:k})}
  else{const c=checkText(t);set('log',uid(),{s:sk,l:x.lv,r:.5,i:k,wc:c.words});c.tips.forEach(y=>{if(TAGS[y.tag])set('p',y.tag,{n:(S.st.p[y.tag]?.n||0)+1})})}
  $('fb').insertAdjacentHTML('beforeend',selfFb(t,x,sk,!ai));$('fb').scrollIntoView({block:'start'})
  dset(k);done(sk==='speak'?(x.k==='lang'?'lang':'spreek'):x.k==='zin'?'zin':'stuk',SK[sk][0]+', '+KN[x.k].toLowerCase(),{zin:4,kort:10,middel:20,lang:15}[x.k]);b.disabled=false},
 async gen(b){const el=$('fb'),t=val('topic'),sk=E.sk;b.disabled=true;el.innerHTML=think('Even schrijven, dit duurt een halve minuut');try{const r=await ask(`Write one original ${sk==='read'?`Dutch reading text of ${E.lv==='B2'?'260-320':'170-210'} words, like an article or letter in the Staatsexamen NT2`:`Dutch listening script of ${E.lv==='B2'?'190-240':'140-180'} words, natural spoken Dutch, two speakers`} at exactly CEFR ${E.lv}. Topic: ${t||'choose something from their interests that will surprise them'}. Invent people and small events; state no doubtful facts about real people or cases.\nAdd 4 multiple-choice questions in Dutch (main idea, detail, reference word, writer's or speaker's intention). The right answer comes first, then two plausible ones of similar length. "why" is one short sentence with the clue in the text.\nReturn only JSON {"title":"",${sk==='read'?'"text":"paragraphs separated by blank lines"':'"lines":[["v","..."],["m","..."]]'},"q":[["question","right","other","other","why"]]}`);
  const q=arr(r?.q).filter(x=>arr(x).length===5).map(x=>x.map(String)).filter(x=>new Set(x.slice(1,4)).size===3),d=arr(r?.lines).filter(l=>arr(l).length===2).map(l=>[l[0]==='m'?'m':'v',String(l[1])]);if(!q.length||!(sk==='read'?r.text:d.length))throw{};
  /* The database may refuse lists inside lists, so these are stored as JSON text */
  const g={id:'g'+uid(),kind:'gen',sk,lv:E.lv,t:String(r.title),x:String(r.text||''),qj:JSON.stringify(q),dj:JSON.stringify(d),created:now()};unpack(g);put(g);dset('topic');openEx(sk,g.id)}catch(e){el.innerHTML=`<p class="small mute mt">${esc(aiMsg(e))}</p>`;b.disabled=false}},
 knm(b){startKnm(b.dataset.id,+b.dataset.n)},theme(b){openTheme(b.dataset.id)},mission(b){const t=val();if(!t)return;const n=!S.st.m[b.dataset.id]?.t;set('m',b.dataset.id,{t});dset('m:'+b.dataset.id);if(n)done('missie','Zelf uitgezocht: '+KNM.find(x=>x.id===b.dataset.id).t,10);toast('Bewaard')},
 review:startReview,guess(b){startGuess(b.dataset.k||'')},dehet,
 gopt(b){const c=R.L[R.i],ok=b.dataset.ok==='1';main.querySelectorAll('.opt').forEach(o=>{o.disabled=true;if(o.dataset.ok==='1')o.classList.add('r');else if(o===b)o.classList.add('x')});set('w',c.id,{b:ok?1:0,d:now()+(ok?18*36e5:6e5)});$('fb').innerHTML=`<p class="mt">${esc(c.en)} <span class="mute">· ${esc(c.pt)}</span></p>${energy()==='laag'?'':hookBox('w:'+c.id)}<div class="row mt"><button class="btn pri" data-a="nextw">Volgende</button>${playC(c)}</div>`;$('fb').scrollIntoView({block:'nearest'})},
 reveal(){const c=R.L[R.i];$('fb').innerHTML=`<div class="card">${wordCard(c)}</div><div class="row"><button class="btn" data-a="grade" data-ok="0">Nog niet</button><button class="btn pri" data-a="grade" data-ok="1">Had ik</button>${playC(c)}</div>${energy()==='laag'?'':hookBox('w:'+c.id)}`},
 grade(b){grade(R.L[R.i],b.dataset.ok==='1');R.i++;drawR()},nextw(){R.i++;drawR()},wplay(b){const c=cards().find(x=>x.id===b.dataset.id);c.au?playClip(c.au):say(c.nl+'. '+(c.ex||''))},
 word(b){const c=cards().find(x=>x.id===b.dataset.id);if(c.au)loadPack('words-'+c.deck);work=true;show(back('Woorden')+`<div class="card mt">${wordCard(c)}</div>${hookBox('w:'+c.id)}<div class="row mt">${playC(c)}${c.kind?`<button class="btn" data-a="delw" data-id="${esc(c.id)}">Verwijder</button>`:''}</div>`)},
 delw(b){if(!b.dataset.s){b.dataset.s=1;b.textContent='Tik nog eens';return}del(b.dataset.id);render()},delp(b){if(!b.dataset.s){b.dataset.s=1;b.textContent='Tik nog eens om te verwijderen';return}del(b.dataset.id);V.klad()},
 async addword(b){const w=val('nw'),f=val('nwf');if(!w)return;b.disabled=true;const fin=r=>{addWord(r,f);const x=all('word')[0];if(x)set('w',x.id,{b:0,d:now()});dset('nw');dset('nwf')};if(!ai){fin({nl:w});return V.woorden()}$('fb').innerHTML=think('Even zoeken');try{const r=await ask(`They met this word or phrase: "${w.slice(0,120)}"${f?` (where: ${f.slice(0,200)})`:''}. It may be Dutch, English or Portuguese, or misspelled. Give the Dutch entry: base form, with de/het if it is a noun, with its fixed preposition if it has one. Return only JSON {"nl":"","en":"short meaning","pt":"Brazilian Portuguese meaning","ex":"one natural Dutch sentence at B1${f?', set where they met it if possible':''}"}`);if(!r?.nl)throw{};fin(r);V.woorden()}catch(e){$('fb').innerHTML=`<p class="small mute mt">${esc(aiMsg(e))}</p>`;b.disabled=false}},
 keep(b){if(fb){addWord(fb.words[+b.dataset.i],'mijn eigen tekst');const x=all('word')[0];if(x&&!S.st.w[x.id])set('w',x.id,{b:0,d:now()});b.disabled=true}},keeptext(){const t=val('keepIn');if(!t)return;addWord({nl:t},X.x.t);const x=all('word')[0];if(x&&!S.st.w[x.id])set('w',x.id,{b:0,d:now()});$('keepIn').value=''},
 async klad(b){const t=val();if(!t)return toast('Three words are enough');b.disabled=true;const p={id:'p'+uid(),kind:'piece',text:t,sk:'klad',created:now()};put(p);if(ai){const f=await feedback($('fb'),t,'A private scribble in Dutch, mixed with English or Portuguese wherever they got stuck.','In "full", give the whole thing in Dutch. In "words", give the Dutch for exactly the bits they wrote in another language. "fixes" only concern what they wrote in Dutch. Do not comment on the content of their life.');if(f){p.fb=f;put(p)}else{del(p.id);b.disabled=false;return}}done('klad','In het klad geschreven, '+wc(t)+' woorden',Math.min(15,4+Math.round(wc(t)/10)));dset('klad');b.disabled=false;if(!ai)$('fb').innerHTML=selfFb(t,null,'klad',true)},
 scene(b){const s=SCENES.find(x=>x.id===b.dataset.id);work=true;T={s,lv:'B1',m:[{role:'assistant',content:s.o}]};drawTalk()},tlv(b){T.lv=b.dataset.k;drawTalk()},
 saym(b){say(T.m[+b.dataset.i].content.replace(/^(Bram|Lotte): /gm,''))},async tr(b){const m=T.m[+b.dataset.i];b.textContent='…';try{const r=await ask(`Give a short, natural translation of this Dutch text, plus the one word or chunk most worth noticing. Return only JSON {"t":"translation","n":"chunk = meaning"}\n\n${m.content}`,{cache:true});m.tr=r.t+' ('+r.n+')';drawChat()}catch(e){toast(aiMsg(e))}},
 async send(b){const t=val();if(!t||!T)return;const me=T;T.m.push({role:'user',content:t});$('ta').value='';dset('talk');drawChat();b.disabled=true;const el=document.createElement('div');el.className='msg them think';$('chat').append(el);el.scrollIntoView({block:'center'});
  try{const r=await ai([{role:'user',content:`${me.s.r}\nThis is a spoken-style conversation in Dutch with a learner. Stay in the role. Write only Dutch at CEFR ${me.lv}: at most 3 short sentences, natural, with one question or opening. Never correct them. If they use an English or Portuguese word, simply use the Dutch word in your reply. If they are lost, say it again more simply. Start with your opening line.`},...me.m.slice(-24)],{cache:false,onText:({text})=>{el.classList.remove('think');el.textContent=text}});me.m.push({role:'assistant',content:r.text})}catch(e){me.m.pop();if(T===me&&$('ta')){$('ta').value=t;dset('talk',t)}toast(aiMsg(e))}
  if(T===me&&$('chat')){drawChat();b.disabled=false;$('chat').lastElementChild.scrollIntoView({block:'center'})}},
 async tdone(b){const u=T.m.filter(m=>m.role==='user').map(m=>m.content);if(!u.length)return toast('Say one thing first');b.disabled=true;const p={id:'p'+uid(),kind:'piece',text:u.join('\n'),sk:'praat',task:T.s.t,created:now()};const f=await feedback($('fb'),p.text,`Their side of a practice conversation (${T.s.t}).`,'Treat it as speech: ignore punctuation and spelling slips. Favour chunks that keep a conversation going.');b.disabled=false;if(f){p.fb=f;put(p);if(!T.fin){T.fin=1;done('praat','Gesprek: '+T.s.t,10)}set('log',uid(),{s:'speak',l:T.lv,r:{A2:.4,B1:.7,B2:1}[f.level],e:f.level});$('fb').scrollIntoView()}},
 mic(b){if(!dict)return;if(b.dataset.on){dict.stop().catch(()=>{});return}micT=$(b.dataset.for);micB=b;base=micT.value?micT.value.trimEnd()+' ':'';dict.start({language:'nl'}).catch(e=>toast(e?.code==='unavailable'?'Dutch dictation is not available here. Type, or use your keyboard microphone.':'The microphone did not start.'))}
};
function stopTestAgain(){show(back('Route')+'<div class="mt" id="qz"></div>');quiz($('qz'),shuffle(G.g.x),{rule:S.st.g[G.g.id].rule,end:(ok,n)=>{log('gram',G.g.lv,ok/n);done('route','Regel getest: '+TAGS[G.g.id],4);toast(ok+' van '+n);stopCard()}})}
let micT,micB,base='';
const pack=g=>{const o={...g};delete o.q;delete o.d;return o},unpack=g=>{if(g.kind==='gen'){try{g.q=JSON.parse(g.qj);g.d=JSON.parse(g.dj)}catch(e){g.q=[];g.d=[]}}return g};
document.addEventListener('click',e=>{if(e.target.id==='sheet')return closeSheet();const b=e.target.closest('[data-a]');if(b&&!b.disabled)A[b.dataset.a]?.(b,e)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('sheet').classList.contains('on')){e.preventDefault();closeSheet()}if((e.key==='Enter'||e.key===' ')&&e.target.closest?.('g[data-a]')){e.preventDefault();A.stop(e.target.closest('g'))}});
addEventListener('hashchange',()=>{closeSheet();route()});

