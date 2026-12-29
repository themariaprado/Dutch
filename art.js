/* Drawings: the canal that lights up, and the Delft tiles above each section. All made with code, no image files. */
const rnd=seed=>()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};
function gracht(lit){
  const H=300,G=214,brick=['#7c2f28','#22356f','#8f5a2c','#38523f','#5a2c4c','#2c5563','#a14a30','#3a3f55'],r=rnd(71);let x=26,out='',left=lit,houses=0,refl='',tail=0,last=null;
  while(houses<7||left>0||tail<2){
    if(houses>=7&&left<=0)tail++;
    const cols=2+(r()>.55?1:0),fl=3+(r()>.6?1:0),w=cols*19+14,top=G-(fl*27+34),c=brick[(houses*3+Math.floor(r()*3))%brick.length],type=houses%5,g=26+r()*12,cx=x+w/2;
    let roof='';
    if(type===0){/* step gable */const s=w/8;roof=`M${x} ${top}v-6h${s}v-8h${s}v-8h${s}v-8h${s*2}v8h${s}v8h${s}v8h${s}v6z`}
    else if(type===1)/* neck gable */roof=`M${x} ${top}q${w*.24} -2 ${w*.26} ${-g}h${w*.48}q${w*.02} ${g-2} ${w*.26} ${g}z`;
    else if(type===2)/* bell gable */roof=`M${x} ${top}c${w*.12} -4 ${w*.12} ${-g*.7} ${w*.3} ${-g*.75}q${w*.2} ${-g*.5} ${w*.4} 0c${w*.18} ${g*.05} ${w*.18} ${g*.75-4} ${w*.3} ${g*.75}z`;
    else if(type===3)/* cornice */roof=`M${x-3} ${top}v-7h${w+6}v7z`;
    else/* spout gable */roof=`M${x} ${top}L${cx-6} ${top-g}h12L${x+w} ${top}z`;
    let win='',shine='';
    for(let f=0;f<fl;f++)for(let k=0;k<cols;k++){const wx=x+10+k*19,wy=G-26-(f+1)*27+8,door=f===-1,on=left>0;if(on)left--;const lastOne=on&&left===0;
      win+=`<rect x="${wx}" y="${wy}" width="12" height="17" fill="${on?'#ffd27a':'#0b1430'}"${lastOne?' data-last="1" class="newlit"':''}/><path d="M${wx+6} ${wy}v17M${wx} ${wy+6}h12" stroke="${on?'#a8702c':'#33436f'}" stroke-width="1"/>`;
      if(on)shine+=`<rect x="${wx}" y="${2*G+12-wy-17}" width="12" height="15" fill="#ffd27a" opacity=".5"/>`}
    const dx=x+w/2-6;
    out+=`<g><path d="M${x} ${G}V${top}h${w}V${G}z" fill="${c}"/><path d="${roof}" fill="${c}" stroke="#f1e6cf" stroke-width="1.6" stroke-linejoin="round"/>${type!==3?`<circle cx="${cx}" cy="${top-9}" r="3.4" fill="#0b1430" stroke="#f1e6cf"/>`:''}<path d="M${x} ${top}h${w}" stroke="#f1e6cf" stroke-width="1.4"/>${win}<path d="M${dx} ${G}v-17q6 -6 12 0v17z" fill="#101b3e" stroke="#f1e6cf" stroke-width="1"/></g>`;
    refl+=`<rect x="${x}" y="${G+12}" width="${w}" height="${Math.min(74,G-top)}" fill="${c}" opacity=".4"/>${shine}`;
    x+=w+(r()>.72?0:3);
    if(houses%4===2){const tx=x+13;out+=`<path d="M${tx} ${G}v-34" stroke="#101b3e" stroke-width="3"/><path d="M${tx-13} ${G-34}q-4 -16 9 -20q8 -12 16 1q13 6 6 19q-15 9 -31 0z" fill="#1d4a3c"/>`;x+=30}
    if(houses%4===0){const lx=x+7;out+=`<path d="M${lx} ${G}v-38" stroke="#0b1430" stroke-width="2.4"/><path d="M${lx-5} ${G-38}h10l-2 -10h-6z" fill="#ffd27a"/><circle cx="${lx}" cy="${G-43}" r="15" fill="#ffd27a" opacity=".16"/>`;x+=16}
    houses++}
  const W=Math.max(x+20,430);let st='',s=rnd(9);for(let i=0;i<W/14;i++)st+=`<circle cx="${(s()*W).toFixed(0)}" cy="${(s()*96).toFixed(0)}" r="${(.5+s()).toFixed(1)}"/>`;
  let wave='';for(let i=0;i<W/22;i++){const wx=s()*W,wy=G+18+s()*62;wave+=`M${wx.toFixed(0)} ${wy.toFixed(0)}h${(14+s()*34).toFixed(0)}`}
  const bx=W>520?300:250;
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true"><rect width="${W}" height="${H}" fill="#14255a"/><rect y="118" width="${W}" height="96" fill="#1d3580"/><rect y="168" width="${W}" height="50" fill="#2a4aa3"/><g fill="#e9edff">${st}</g><circle cx="${W-70}" cy="46" r="20" fill="#f4e7c3"/><circle cx="${W-62}" cy="41" r="17" fill="#14255a"/>${out}<rect y="${G}" width="${W}" height="8" fill="#c9b48d"/><rect y="${G+8}" width="${W}" height="5" fill="#5e4a3a"/><rect y="${G+13}" width="${W}" height="${H-G-13}" fill="#0e1b45"/><svg y="${G+13}" width="${W}" height="${H-G-13}" viewBox="0 ${G+13} ${W} ${H-G-13}">${refl}</svg><path d="${wave}" stroke="#0e1b45" stroke-width="3"/><path d="${wave}" stroke="#7f9be6" stroke-width="1" opacity=".55" transform="translate(5 3)"/>
  <g transform="translate(${bx} ${G+34})"><path d="M0 8h92q-6 18 -16 18H16Q4 26 0 8z" fill="#b5402c" stroke="#f1e6cf" stroke-width="1.5"/><path d="M24 8V-4h38V8z" fill="#f1e6cf"/><path d="M30 -1h8v6h-8zM44 -1h8v6h-8z" fill="#ffd27a"/><path d="M76 8V-8l10 4l-10 3" stroke="#f1e6cf" stroke-width="1.5" fill="#d9661f"/></g>
  <g transform="translate(150 ${G-13})" fill="none" stroke="#f1e6cf" stroke-width="1.7"><circle cx="0" cy="6" r="7"/><circle cx="23" cy="6" r="7"/><path d="M0 6l7 -11h12l4 11M7 -5l5 11l7 -11M4 -8h6M19 -5l-2 -5h6"/></g></svg>`}

/* one Delft tile, 100 x 100, blue line on white */
const MOTIF={
 tulp:'M50 82V44M50 72Q34 70 30 54Q46 54 50 72M50 66Q64 64 70 50Q54 50 50 66M36 26q0 22 14 22q14 0 14 -22l-8 8l-6 -12l-6 12z',
 molen:'M40 84l5 -34h10l5 34zM44 50q6 -9 12 0M50 47L28 25M50 47L72 25M50 47L28 69M50 47L72 69M28 25l-5 5l19 19M72 25l-5 -5L48 39M72 69l5 -5L58 45M28 69l5 5l19 -19M47 84v-9h6v9M30 84h40',
 fiets:'M16 62a14 14 0 1 0 28 0a14 14 0 1 0 -28 0M56 62a14 14 0 1 0 28 0a14 14 0 1 0 -28 0M30 62L42 38H62L70 62M42 38L51 62L62 38M30 62H51M36 34h11M62 38L58 28h10',
 vis:'M18 50q26 -26 50 0q-24 26 -50 0zM68 50l15 -13v26zM30 47a2 2 0 1 0 .1 0M42 41q8 9 0 18M52 42q7 8 0 16M20 72q8 -5 15 0t15 0t15 0t15 0',
 boek:'M50 32q-14 -9 -32 -4v42q18 -5 32 4q14 -9 32 -4V28q-18 -5 -32 4zM50 32v42M26 40q9 -2 17 2M26 50q9 -2 17 2M57 42q8 -4 17 -2M57 52q8 -4 17 -2',
 weegschaal:'M50 22v54M34 80h32M50 28H24M50 28h26M24 28L14 54h20zM76 28L66 54h20zM14 54q10 12 20 0M66 54q10 12 20 0M46 22a4 4 0 1 0 8 0a4 4 0 1 0 -8 0',
 huis:'M32 82V44h6v-7h6v-7h12v7h6v7h6v38zM42 50h6v9h-6zM54 50h6v9h-6zM45 82V68h10v14M24 82h52M50 36a2 2 0 1 0 .1 0',
 kopje:'M28 42h38v16q0 16 -19 16t-19 -16zM66 46q13 0 11 10q-2 8 -12 7M22 80h50M38 34q-5 -6 0 -11M48 34q-5 -6 0 -11M58 34q-5 -6 0 -11',
 vogel:'M20 58q16 4 24 -12q6 -14 20 -10q8 2 9 9l9 3l-9 3q-2 20 -24 20q-18 0 -29 -13zM64 43a1.6 1.6 0 1 0 .1 0M40 56q10 8 20 -4M46 71v10M54 71v10M40 82h22',
 poort:'M20 82V34h60v48M30 82V56q20 -22 40 0v26M20 44h60M26 34V26h8v8M46 34V22h8v12M66 34V26h8v8',
 ster:'M50 18l8 24l25 1l-20 15l8 25l-21 -15l-21 15l8 -25l-20 -15l25 -1zM50 40v20M40 50h20',
 veer:'M24 80Q40 40 78 20Q76 58 40 66M24 80Q44 56 62 38M44 58l-2 -14M52 50l-1 -15M54 58l14 -3',
 oor:'M36 66q-10 -10 -8 -24q4 -20 24 -20q22 2 22 24q0 12 -12 20q-6 5 -7 12q-4 10 -14 6M40 46q0 -12 12 -12q11 1 10 12q-2 8 -10 10',
 sleutel:'M22 50a13 13 0 1 0 26 0a13 13 0 1 0 -26 0M48 50h34M70 50v11M78 50v9M31 50a4 4 0 1 0 8 0a4 4 0 1 0 -8 0'
};
const CORNER='M0 14Q10 14 14 0M0 22Q18 20 22 0M8 8l6 6';
const tile=(m,i=0)=>`<svg class="tile" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="${['#f6f3ea','#eef0ec','#f3efe2'][i%3]}"/><g fill="none" stroke="#24489c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="${MOTIF[m]}" /><g stroke-width="1.8" opacity=".85"><path d="${CORNER}"/><path d="${CORNER}" transform="translate(100) scale(-1 1)"/><path d="${CORNER}" transform="translate(0 100) scale(1 -1)"/><path d="${CORNER}" transform="translate(100 100) scale(-1 -1)"/></g></g></svg>`;
const LOOK={spel:['#b83a1c','ster','vogel','fiets','tulp','vis'],straat:['#1d5a48','huis','fiets','kopje','sleutel','molen'],examen:['#17171a','boek','veer','oor','ster','poort'],atelier:['#6d2a50','veer','ster','kopje','boek','sleutel'],route:['#23489c','poort','molen','fiets','huis','vis'],woorden:['#8a5510','tulp','boek','vogel','sleutel','oor'],knm:['#b84a0c','molen','weegschaal','huis','vis','poort'],klad:['#3b4a52','veer','kopje','boek','tulp','ster'],praat:['#1d5a48','kopje','oor','vogel','huis','fiets']};
const tiles=v=>`<div class="tegels" aria-hidden="true">${[1,2,3,4,5,1,3,2,5,4].map((k,i)=>tile(LOOK[v][k],i)).join('')}</div>`;
