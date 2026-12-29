/* Spel, Straat, the surprise mix, legal words and the feedback that runs on your own device. */

/* ---------- items for the mix; each has a key, so a missed one comes back ---------- */
const POOL={
 gap:()=>GAPS.map((q,i)=>({q:q[0],a:q[1],o:q.slice(1,4),w:q[4],full:q[0].replace('___',q[1]),key:'gap-'+i,lab:'Vul het gat'})),
 slip:()=>SLIPS.map((s,i)=>({...s,slip:true,key:'slip-'+i,lab:'Spot de fout'})),
 build:()=>BUILD.map((b,i)=>({o:b.nl.replace(/[.?!,]/g,''),en:b.en,w:'',key:'build-'+i,lab:'Bouw de zin'})),
 says:()=>SAYS.map((q,i)=>({q:q[0],a:q[1],o:q.slice(1,4),w:q[4],key:'says-'+i,lab:'Wat bedoelen ze?'})),
 hear:()=>HEAR.map((q,i)=>({au:'hear-'+i,q:q[1],a:q[2],o:q.slice(2,5),w:q[5],said:q[0],key:'hear-'+i,lab:'Hoor je het?'})),
 bite:()=>BITES.map((b,i)=>({x:b.x,q:b.q[0],a:b.q[1],o:b.q.slice(1,4),w:b.q[4],key:'bite-'+i,lab:'Hapje examen, '+b.lv})),
 knm:()=>KNM.flatMap(t=>t.q.map((q,i)=>({q:q[0],a:q[1],o:q.slice(1,-1),w:q.at(-1),key:'knm-'+t.id+'-'+i,lab:'KNM: '+t.t}))),
 law:()=>LAW.filter(l=>S.st.l[l.id]&&now()-S.st.l[l.id].u>DAY).map(l=>({x:l.ex,q:'Wat is '+l.nl+'?',a:l.en,o:[l.en,...shuffle(LAW.filter(x=>x!==l)).slice(0,2).map(x=>x.en)],w:'You saw this one before. '+l.pt+'.',key:'jur-'+l.id,lab:'Klein juridisch'})),
 word:()=>cards().filter(c=>c.ex&&c.en&&S.st.w[c.id]&&S.st.w[c.id].d<=now()&&deckCards[c.deck]).map(c=>({x:c.ex,q:c.nl,a:c.en,o:[c.en,...shuffle(deckCards[c.deck].filter(x=>x.id!==c.id&&x.en!==c.en)).slice(0,2).map(x=>x.en)],w:c.pt?'Em português: '+c.pt+'.':'',key:'w:'+c.id,lab:'Woord dat terugkomt'})),
 own:()=>all('own').map(o=>({x:o.x||'',q:o.q,a:o.a,o:[o.a,o.b,o.c].filter(Boolean),w:'Your own question.',key:'own-'+o.id,lab:'Door jou gemaakt'}))
};
const xs=k=>k.startsWith('w:')?S.st.w[k.slice(2)]:k.startsWith('knm-')?S.st.k[k.slice(4)]&&{d:S.st.k[k.slice(4)].ok?S.st.k[k.slice(4)].u+9*DAY:0,u:S.st.k[k.slice(4)].u}:S.st.x[k];
const rank=q=>{const s=xs(q.key);return s?(s.d<=now()?0:2):1};
const pickQ=(type,n)=>{const L=shuffle(POOL[type]());return L.sort((a,b)=>rank(a)-rank(b)||(rank(a)===2?xs(a.key).u-xs(b.key).u:0)).slice(0,n).map(q=>({...q,o:Array.isArray(q.o)?shuffle(q.o):q.o}))};
function gradeQ(c,ok){const k=c.key;if(!k)return;if(k.startsWith('w:')){const w=cards().find(x=>x.id===k.slice(2));if(w)grade(w,ok);return}if(k.startsWith('knm-')){set('k',k.slice(4),{ok:ok?1:0});return}const b=ok?Math.min(5,(S.st.x[k]?.b||0)+1):0;set('x',k,{b,d:now()+(ok?STEP[b]*DAY-6*36e5:6e5)})}
const endCard=(ok,n,miss,again)=>`<div class="done-burst" aria-hidden="true">${tile(['tulp','vogel','ster','vis','molen','fiets'][n%6])}</div><p class="prompt">${n?ok+' van '+n+'.':'Klaar.'} ${n&&ok===n?'Alles raak.':'Weer een raam verlicht.'}</p>${miss.length?'<p class="small mute mt">These come back by themselves in a later mix.</p>':''}${missHTML(miss.slice(0,6))}<div class="row mt"><button class="btn pri" data-a="back">Klaar</button>${again}</div>`;
function startMix(m){work=true;const e=energy(),plan=e==='laag'?['gap','says','hear','word','slip','law','knm']:['gap','hear','slip','bite','word','build','says','knm','own','law'];
  const L=Object.fromEntries(plan.map(t=>[t,pickQ(t,t==='law'?2:t==='own'?3:m*2+4)])),qs=[];for(let i=0;qs.length<m*14&&plan.some(t=>L[t].length);i++){const t=plan[i%plan.length];if(L[t].length)qs.push(L[t].shift())}
  show(back('Stop')+'<div id="qz"></div>');quiz($('qz'),qs,{until:now()+m*6e4,on:gradeQ,end:(ok,n,miss)=>{if(!n)return render();log('mix','B1',ok/n);done('mix','Mix van '+m+' minuten, '+n+' vragen',Math.min(20,3+n));$('qz').innerHTML=endCard(ok,n,miss,`<button class="btn" data-a="mix" data-m="${m}">Nog een rondje</button>`);scrollTo(0,0)}})}
const GAMES={slip:['Spot de fout','One bit is off. Tap it.',8,'vis'],gap:['Het gat','The small word that holds the sentence.',10,'sleutel'],build:['Zinnenbouwer','Tap the words into order.',6,'huis'],says:['Wat bedoelen ze?','What Dutch people say, and what they mean.',6,'kopje'],hear:['Hoor je het?','Half drie, negenendertig, wel of niet.',8,'oor'],bite:['Hapjes lezen','A tiny exam text, one question.',5,'boek']};
function startGame(k){const [t,,n]=GAMES[k];work=true;show(back(view==='examen'?'Examen':'Spel')+`<h2 style="margin-top:8px">${t}</h2><div id="qz"></div>`);
  quiz($('qz'),pickQ(k,n),{on:gradeQ,end:(ok,n,miss)=>{log(k==='bite'?'read':k==='hear'?'listen':'gram','B1',ok/n);done('spel-'+k,t+', '+ok+' van '+n,6);$('qz').innerHTML=endCard(ok,n,miss,`<button class="btn" data-a="game" data-k="${k}">Nog een keer</button>`);scrollTo(0,0)}})}

/* matching pairs */
let M=null;
function startMatch(){const d=shuffle(Object.keys(DECKS))[0],p=shuffle([...shuffle(deckCards[d].filter(c=>due().some(x=>x.id===c.id))),...shuffle(deckCards[d])].filter((c,i,a)=>a.findIndex(x=>x.id===c.id)===i).slice(0,5));work=true;
  M={p,l:shuffle(p),r:shuffle(p),s:null,ok:new Set(),slips:0,d,fast:now()};drawMatch()}
function drawMatch(){const b=(c,side)=>`<button class="pair ${M.ok.has(c.id)?'ok':''} ${M.s?.side===side&&M.s.id===c.id?'on':''}" data-a="pair" data-id="${c.id}" data-k="${side}" ${M.ok.has(c.id)?'disabled':''}>${esc(side==='l'?c.nl:c.en)}</button>`;
  show(back('Spel')+`<h2 style="margin-top:8px">Koppelen <span class="mono">${esc(DECKS[M.d].t)}</span></h2><p class="small mb">Tap a Dutch word, then its meaning.</p><div class="pairs"><div>${M.l.map(c=>b(c,'l')).join('')}</div><div>${M.r.map(c=>b(c,'r')).join('')}</div></div><div id="qfb"></div>`);
  if(M.ok.size===M.p.length){done('koppel','Vijf paren gekoppeld',5);$('qfb').innerHTML=`<p class="prompt mt">${M.slips?'Alle vijf gevonden.':'In één keer goed.'}</p><div class="row mt"><button class="btn pri" data-a="match">Nog vijf</button><button class="btn" data-a="back">Klaar</button></div>`;chime()}}

/* DE SPELKAST */
V.spel=()=>{const miss=Object.values(S.st.x).filter(x=>x.d<=now()).length;show(H('Speel','je beter','Kort, snel,<br>nooit een straf')+`<button class="door wide" data-a="mix" data-m="5"><b>Verras me</b><span class="small">Five minutes, everything mixed. Mixing feels harder and sticks better.${miss?' '+miss+' old misses are ready for revenge.':''}</span></button>
  <div class="games">${Object.entries(GAMES).map(([k,[t,s,,m]])=>`<button class="game" data-a="game" data-k="${k}">${tile(m)}<b>${t}</b><span class="small">${s}</span></button>`).join('')}<button class="game" data-a="match">${tile('tulp')}<b>Koppelen</b><span class="small">Five pairs, no clock.</span></button><button class="game" data-a="dehet">${tile('weegschaal')}<b>De of het</b><span class="small">Ten taps, harder words.</span></button></div>`)};

/* STRAAT: daily life, with choices */
const sceneN=id=>S.st.t['s:'+id]?.n||0,nextScene=()=>[...STREET].sort((a,b)=>sceneN(a.id)-sceneN(b.id))[0];
let Z=null;
V.straat=()=>show(H('Op','straat','Jij kiest<br>wat je zegt')+`<p class="lede mb">Real situations, real answers. Pick what you would say and see what happens.</p><div class="list">${STREET.map(s=>`<button class="item" data-a="scene2" data-id="${s.id}"><span><b>${s.t}</b><span class="small mute">${s.e}</span></span><span class="mono ${sceneN(s.id)?'acc':'mute'}">${sceneN(s.id)?sceneN(s.id)+'× gespeeld':'nieuw'}</span></button>`).join('')}</div>
  ${ai?`<h2>Vrij praten <span class="mono">met Claude</span></h2><div class="list">${SCENES.map(s=>`<button class="item" data-a="scene" data-id="${s.id}"><span><b>${s.t}</b><span class="small mute">${s.e}</span></span><span class="mono acc">start</span></button>`).join('')}</div>`:''}`);
function openScene(id){const s=STREET.find(x=>x.id===id);work=true;Z={s,i:0,h:[],p:0};loadPack('words-sc_'+id);drawScene()}
const auS=(i,best)=>'sc_'+Z.s.id+'-'+(i*2+(best?1:0));
function drawScene(){const {s,i,h}=Z,st=s.s[i];
  const past=h.map((x,j)=>`<div class="msg them">${esc(s.s[j][0])}</div><div class="msg me">${esc(x)}</div>`).join('');
  if(!st){set('t','s:'+s.id,{n:sceneN(s.id)+1});done('straat','Scène: '+s.t,10);show(back('Straat')+`<h2 style="margin-top:8px">${s.t}</h2><p class="prompt">${Z.p>=s.s.length*2-1?'Dat liep als vanzelf.':Z.p>=s.s.length?'Je hebt je gered.':'Je bent eruit gekomen. Nog een keer en het loopt.'}</p>
    <h2>Nu hardop</h2><p class="small mb">Same scene, no choices. Play the line, answer out loud, then compare.</p><div>${s.s.map((x,j)=>`<div class="aloud"><button class="link" data-a="sc" data-i="${j}">▶ ${esc(x[0])}</button><details><summary class="small">Een sterk antwoord</summary><p class="se">${esc(x[1][0][0])}</p><div class="row"><button class="btn" data-a="sc" data-i="${j}" data-b="1">▶ Luister</button><button class="btn" data-a="sckeep" data-i="${j}">+ Bewaar</button></div></details></div>`).join('')}</div><div class="row mt"><button class="btn pri" data-a="back">Klaar</button><button class="btn" data-a="scene2" data-id="${s.id}">Nog een keer</button></div>`);return}
  const o=shuffle(st[1]);Z.o=o;show(back('Straat')+`<div class="row sp mono mute"><span>${s.t}</span><span>${i+1} van ${s.s.length}</span></div>${i?'':`<p class="note"><b class="h">Jouw doel</b>${esc(s.g)}</p>`}<div class="chat">${past}<div class="msg them now">${esc(st[0])}<div><button class="link small" data-a="sc" data-i="${i}">▶ Luister</button></div></div></div><p class="small mb">What do you say?</p>${o.map((x,j)=>`<button class="opt" data-a="say2" data-i="${j}">${esc(x[0])}</button>`).join('')}<div id="qfb"></div>`);
  if(i){playClip(auS(i));main.querySelector('.now').scrollIntoView({block:'center'})}}

/* KLEIN JURIDISCH: seeing is enough */
const lawToday=()=>{const t=Object.entries(S.st.l).filter(([k,x])=>day(x.u)===day()&&x.n===1);if(t.length)return LAW.find(l=>l.id===t[0][0]);return LAW.find(l=>!S.st.l[l.id])||LAW[Math.floor(now()/DAY)%LAW.length]};
const seeLaw=id=>set('l',id,{n:(S.st.l[id]?.n||0)+1});
const lawBit=l=>`<p><b>${esc(l.nl)}</b>: ${esc(l.en)} <span class="mute">· ${esc(l.pt)}</span></p><p class="small mute">Waar je het ziet: ${esc(l.w)}</p><button class="link small" data-a="lawplay" data-id="${l.id}">▶ Luister</button>`;

/* ---------- feedback without anyone else ---------- */
const UPG={B1:['omdat','daarom','maar','als','dus'],B2:['hoewel','waardoor','daarentegen','bovendien','aangezien','desondanks']};
function selfFb(t,x,sk,withTips){const c=checkText(t),lv=x?.lv||'B1',m=x&&MODEL[sk]?.[x.id],pts=x?x.p.split('\n').filter(l=>l.startsWith('•')).map(l=>l.slice(2)):[],aim=x?(sk==='speak'?{20:25,30:45,120:180}[x.s]:{zin:10,kort:x.lv==='B2'?80:50,middel:150}[x.k]):0;
  const newL=UPG[lv].filter(l=>!c.links.includes(l)).slice(0,2),low=energy()==='laag';
  return `<div class="card mt">${withTips&&(c.tips.length||c.foreign.length)?`<div class="mono acc">Kijk hier nog eens</div>${c.tips.slice(0,4).map(f=>`<div class="fix"><p class="se">“${esc(f.before)}”</p><p class="small">${esc(f.hint)}</p><details ${low?'open':''}><summary class="small">Laat zien</summary><p class="se"><b class="hl">${esc(f.after)}</b></p><p class="small mute">${esc(f.why)}</p>${TAGS[f.tag]?`<button class="link small" data-a="stop" data-id="${f.tag}">Loop deze route: ${TAGS[f.tag]}</button>`:''}</details></div>`).join('')}${c.foreign.length?`<p class="mt">${c.foreign.slice(0,6).map(([a,b])=>`<span class="chip">${esc(a)} → <b>&nbsp;${esc(b)}</b></span>`).join(' ')}</p>`:''}`:withTips?`<div class="mono acc">Dit werkt</div><p class="se">None of the usual slips in ${c.words} words.</p>`:''}
  ${x?`<p class="small mt"><b>${c.words}</b> woorden${aim?', the task fits about '+aim:''}. ${c.links.length?'Your linking words: '+c.links.slice(0,6).map(esc).join(', ')+'.':''} ${newL.length&&x.k!=='zin'?'Try one more: <b>'+newL.join('</b> or <b>')+'</b>.':''}</p>`:''}
  ${pts.length?`<div class="mono acc mt">Staat alles erin?</div>${pts.map(p=>`<label class="tick"><input type="checkbox"><span>${esc(p)}</span></label>`).join('')}`:''}
  ${m?`<details class="mt"><summary>Eén mogelijk antwoord</summary><p class="small mute">Compare, do not copy. Which one phrase do you want to steal?</p><p class="se" style="white-space:pre-line">${esc(m.m)}</p>${canSay()?`<button class="btn mt" data-a="saymodel" data-sk="${sk}" data-id="${esc(x.id)}">▶ Luister</button>`:''}<div class="row mt">${m.k.map(k=>`<button class="chip" data-a="steal" data-t="${esc(k)}">+ ${esc(k)}</button>`).join('')}</div></details>`:''}
  ${withTips?'<p class="small mute mt">This checker knows common patterns, not meaning. It misses things, so no comment does not mean perfect.</p>':''}</div>`}

Object.assign(A,{
 mix(b){startMix(+b.dataset.m)},game(b){startGame(b.dataset.k)},match:startMatch,
 pair(b){const id=b.dataset.id,k=b.dataset.k;if(!M.s||M.s.side===k)M.s={side:k,id};else{if(M.s.id===id){M.ok.add(id);const c=M.p.find(x=>x.id===id);if(!S.st.w[id])set('w',id,{b:1,d:now()+DAY});chime()}else{M.slips++;b.classList.add('no');M.s=null;const o=main.querySelector('.pair.on');o?.classList.remove('on');setTimeout(()=>b.classList.remove('no'),500);return}M.s=null}const y=scrollY;drawMatch();scrollTo(0,y)},
 part(b){const k=b.dataset.k;if(k==='knm')return go('knm');E.sk=k;go('examen')},
 scene2(b){openScene(b.dataset.id)},sc(b){playClip(auS(+b.dataset.i,b.dataset.b))},
 say2(b){const x=Z.o[+b.dataset.i],best=Z.s.s[Z.i][1][0];Z.p+=x[1];Z.h.push(best[0]);main.querySelectorAll('.opt').forEach((e,i)=>{e.disabled=true;if(Z.o[i]===best)e.classList.add('r');else if(e===b)e.classList.add(x[1]?'mid':'x')});
  $('qfb').innerHTML=`<p class="note ${x[1]===2?'yes':''}"><b class="h">${['Dat landt niet','Dat werkt','Sterk'][x[1]]}</b>${esc(x[2])}</p>${x[1]<2?`<p class="small mute mb">${esc(best[2])}</p>`:''}<div class="row"><button class="btn pri" data-a="scnext">Verder</button><button class="btn" data-a="sc" data-i="${Z.i}" data-b="1">▶ Het sterke antwoord</button></div>`;if(x[1]===2)chime();$('qfb').scrollIntoView({block:'nearest'})},
 scnext(){Z.i++;drawScene()},sckeep(b){const x=Z.s.s[+b.dataset.i][1][0];addWord({nl:x[0].length>70?x[0].split(/(?<=[.?!])\s/)[0]:x[0],en:x[2]},Z.s.t);b.disabled=true},
 lawshow(b){const l=LAW.find(x=>x.id===b.dataset.id);if(!(S.st.l[l.id]&&day(S.st.l[l.id].u)===day()))seeLaw(l.id);$('lawb').innerHTML=lawBit(l)},lawplay(b){playClip(b.dataset.id)},
 laws(){work=true;const L=LAW.filter(l=>S.st.l[l.id]);show(back('Woorden')+`<h2 style="margin-top:8px">Klein juridisch <span class="mono">${L.length} van ${LAW.length} gezien</span></h2><p class="small mb">Nothing to learn by heart. Open one when you are curious.</p>${LAW.map(l=>`<details class="lawrow" data-law="${l.id}"><summary>${esc(l.nl)}${S.st.l[l.id]?' <span class="acc">●</span>':''}</summary><p class="se">“${esc(l.ex)}”</p>${lawBit(l)}</details>`).join('')}`)},
 saymodel(b){say(MODEL[b.dataset.sk][+b.dataset.id].m.replace(/\n+/g,' '))},steal(b){addWord({nl:b.dataset.t},'een voorbeeldtekst');b.disabled=true}
});
document.addEventListener('toggle',e=>{const id=e.target.dataset?.law;if(id&&e.target.open&&!S.st.l[id])seeLaw(id)},true);
