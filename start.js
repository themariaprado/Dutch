/* ---------- boot ---------- */
for(const i of S.items.values())unpack(i);
theme();
route();
if(!window.claude&&'serviceWorker' in navigator&&isSecureContext)navigator.serviceWorker.register('sw.js').catch(()=>{});
const quiet=()=>!work&&!/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||'')&&!$('fb')?.innerHTML;
(async()=>{
  if(!window.claude?.use)return;
  claude.use('sample').then(x=>{ai=x;if(quiet())V[view]()});
  claude.use('tts').then(x=>{tts=x});
  claude.use('dictation').then(d=>{dict=d;if(!d)return;const w=t=>{if(micT){micT.value=base+t;micT.dispatchEvent(new Event('input',{bubbles:true}))}};d.onPartial(({text})=>{if(text)w(text)});d.onFinal(({text})=>{base=(base+text).replace(/^\s+/,'');w('')});d.onState(({state})=>{if(!micB)return;const on=state==='listening';on?micB.dataset.on=1:delete micB.dataset.on;micB.textContent=on?'■ Stop':'● Spreek';micB.classList.toggle('pri',on)});if(quiet())V[view]()});
  const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]),id=user?await user.id().catch(()=>null):null;
  if(!db||!id)return;
  col=db.collection('data/users/'+id);
  col.onSnapshot(sn=>{const first=!ready,cached=sn.metadata.fromCache;const seen=new Set();
    sn.docs.forEach(x=>{const v=x.data();if(!v)return;if(x.id==='state'){merge(S.st,v);return}seen.add(x.id);const l=S.items.get(x.id);if(!pend[x.id]&&!busyDoc[x.id]&&(!l||(l.updated||0)<=(v.updated||0)))S.items.set(x.id,unpack({...v,id:x.id}))});
    if(!cached){if(first){ready=true;storeNote='Saved privately in your Claude account, so it follows you between phone and computer.';for(const [k,i] of S.items)if(!seen.has(k))push(k,()=>i.kind==='gen'?pack(i):i);if(Object.values(S.st).some(m=>Object.keys(m).length))saveSt()}
      else for(const k of [...S.items.keys()])if(!seen.has(k)&&!pend[k]&&!busyDoc[k])S.items.delete(k)}
    saveLocal();theme();head();if(quiet())V[view]()},()=>{col=null;storeNote='Your account storage is not reachable, so this is kept on this device.'});
})();
