/* Quant Explorer: Alpha Trail · engine */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const KEY="quantexplorer-v1",PTS=[50,30,15,5],STARS=[3,2,1,1];
const SECCOL={S1:"#24bfe0",S2:"#a77bf3",S3:"#3ccf6e",S4:"#f6a23a",S5:"#f0524f",S6:"#ffd166",F1:"#5cc8e6",F2:"#b49cff",F3:"#6fd6a0",F4:"#ffb950",F5:"#ff7a78"};
let S;
function fresh(){return{lv:-1,ph:"story",ln:0,tried:[],sc:0,stars:[]}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function load(){try{const v=JSON.parse(localStorage.getItem(KEY));if(v&&typeof v.lv==="number")return v}catch(e){}return null}
let HOME=true;
const isDone=i=>S.stars[i]!=null;
const doneIdx=()=>L.map((_,i)=>i).filter(isDone);
function solved(){return doneIdx().length}
function order(n,seed){const a=[...Array(n).keys()];let s=seed*7+3;for(let i=n-1;i>0;i--){s=(s*9301+49297)%233280;const j=Math.floor(s/233280*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const stars=n=>`<span class="stars" aria-label="${n} of 3 stars">${"★".repeat(n)}<s>${"★".repeat(3-n)}</s></span>`;
const aum=lv=>Math.round(2+Math.max(0,lv)**2*0.4);

/* =================== charts =================== */
const W=600,H=430,M={l:62,r:18,t:22,b:50};
const C={cy:"#24bfe0",or:"#f6a23a",gr:"#3ccf6e",rd:"#f0524f",pu:"#a77bf3",ye:"#ffd166",mu:"#8b9099",ln:"rgba(255,255,255,.12)"};
function nice(a,b,n=5){if(a===b){a-=1;b+=1}const sp=(b-a)/n,p=10**Math.floor(Math.log10(sp)),f=sp/p,st=(f<1.5?1:f<3?2:f<7?5:10)*p,t=[];for(let v=Math.ceil(a/st)*st;v<=b+st*1e-6;v+=st)t.push(+v.toFixed(10));return t}
const fmtN=v=>{const a=Math.abs(v);return a>=1000?Math.round(v).toLocaleString("en-IN"):a>=100?v.toFixed(0):a>=10?(+v.toFixed(1)).toString():(+v.toFixed(2)).toString()};
function axes(xr,yr,o={}){const X=x=>M.l+(x-xr[0])/(xr[1]-xr[0])*(W-M.l-M.r),Y=y=>H-M.b-(y-yr[0])/(yr[1]-yr[0])*(H-M.t-M.b);let s="";
 if(!o.noy)nice(yr[0],yr[1],o.ny||5).forEach(t=>{if(t<yr[0]-1e-9||t>yr[1]+1e-9)return;s+=`<line x1="${M.l}" x2="${W-M.r}" y1="${Y(t)}" y2="${Y(t)}" stroke="${C.ln}"/><text class="tk" x="${M.l-8}" y="${Y(t)+4}" text-anchor="end">${o.yf?o.yf(t):fmtN(t)}</text>`});
 if(!o.nox)nice(xr[0],xr[1],o.nx||6).forEach(t=>{if(t<xr[0]-1e-9||t>xr[1]+1e-9)return;s+=`<line x1="${X(t)}" x2="${X(t)}" y1="${H-M.b}" y2="${H-M.b+5}" stroke="${C.mu}"/><text class="tk" x="${X(t)}" y="${H-M.b+20}" text-anchor="middle">${fmtN(t)}</text>`});
 s+=`<line x1="${M.l}" x2="${W-M.r}" y1="${H-M.b}" y2="${H-M.b}" stroke="${C.mu}"/>`;
 if(o.xl)s+=`<text class="al" x="${(M.l+W-M.r)/2}" y="${H-8}" text-anchor="middle">${esc(o.xl)}</text>`;
 if(o.yl)s+=`<text class="al" transform="translate(16 ${(M.t+H-M.b)/2}) rotate(-90)" text-anchor="middle">${esc(o.yl)}</text>`;
 return{X,Y,s}}
const svg=(b,extra="")=>`<svg viewBox="0 0 ${W} ${H}" class="ch" role="img">${b}${extra}</svg>`;
const noteT=n=>n?`<g class="nt"><rect x="${W-M.r-n.length*7.6-22}" y="${M.t}" width="${n.length*7.6+20}" height="30" rx="15"/><text x="${W-M.r-12}" y="${M.t+20}" text-anchor="end">${esc(n)}</text></g>`:"";
function legend(items,x=M.l+10,y=M.t+6){return items.map(([l,c],i)=>`<g transform="translate(${x} ${y+i*22})"><rect width="14" height="14" rx="3" fill="${c}"/><text class="lg" x="20" y="12">${esc(l)}</text></g>`).join("")}
function mark(X,x,label,c,i=0){return `<line x1="${X(x)}" x2="${X(x)}" y1="${M.t+8}" y2="${H-M.b}" stroke="${c}" stroke-width="2.5" stroke-dasharray="6 4"/><g class="mk"><rect x="${X(x)-label.length*4.2-8}" y="${M.t+4+i*26}" width="${label.length*8.4+16}" height="22" rx="11" fill="${c}"/><text x="${X(x)}" y="${M.t+19+i*26}" text-anchor="middle">${esc(label)}</text></g>`}

const VIZ={
 table(v){return `<div class="vt"><table><thead>${v.tags?`<tr class="tg">${v.tags.map((t,i)=>`<th class="${i===v.hl?"hl":""}"><span class="tag t${i}">${esc(t)}</span></th>`).join("")}</tr>`:""}<tr>${v.head.map((h,i)=>`<th class="${i===v.hl?"hl":""}">${esc(h)}</th>`).join("")}</tr></thead><tbody>${v.rows.map(r=>`<tr>${r.map((c,i)=>`<td class="${i===v.hl?"hl":""}">${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>${v.hl===4?`<p class="vt-n">₹400 ÷ ₹200 = 2 ✓ &nbsp; 2020 ÷ 2010 = ? ✗</p>`:""}</div>`},
 hist(v){const all=v.data.concat(v.data2||[]);let[a,b]=v.range||[Math.min(...all),Math.max(...all)];if(!v.range){const p=(b-a)*.04;a-=p;b+=p}const nb=v.bins||20,bw=(b-a)/nb;
  const cnt=d=>{const c=Array(nb).fill(0);d.forEach(x=>{const i=Math.floor((x-a)/bw);if(i>=0&&i<nb)c[i]++});return c};
  const c1=cnt(v.data),c2=v.data2?cnt(v.data2):null;let ym=Math.max(...c1,...(c2||[0]));
  let ov=null;if(v.overlay){const m=mean(v.data),s=sdev(v.data);ov=x=>npdf(x,m,s)*v.data.length*bw;ym=Math.max(ym,ov(m))}
  const A=axes([a,b],[0,ym*1.12],{xl:v.xl,yl:"Count"});let s=A.s;
  const bars=(c,col,op)=>c.map((n,i)=>{const x0=a+i*bw,isT=v.tails&&(Math.abs(x0+bw/2)>v.tails);return n?`<rect class="gb" x="${A.X(x0)+1}" y="${A.Y(n)}" width="${Math.max(1,A.X(x0+bw)-A.X(x0)-2)}" height="${A.Y(0)-A.Y(n)}" fill="${isT?C.rd:col}" opacity="${op}" rx="2"/>`:""}).join("");
  s+=bars(c1,C.cy,c2?.75:.9);if(c2)s+=bars(c2,C.or,.6);
  if(ov){let p="";for(let i=0;i<=120;i++){const x=a+(b-a)*i/120;p+=(i?"L":"M")+A.X(x).toFixed(1)+","+A.Y(ov(x)).toFixed(1)}s+=`<path d="${p}" fill="none" stroke="${C.ye}" stroke-width="3"/>`}
  (v.marks||[]).forEach((m,i)=>s+=mark(A.X,Math.max(a,Math.min(b,m[1])),m[0]+" "+fmtN(m[1]),m[2],i));
  if(v.leg)s+=legend([[v.leg[0],C.cy],[v.leg[1],C.or]],W-M.r-150,v.note?M.t+40:M.t+6);
  if(ov)s+=legend([["Normal curve, same σ",C.ye]],W-M.r-200);
  if(v.tails)s+=legend([[`Beyond ±${v.tails}σ`,C.rd]],W-M.r-200,M.t+28);
  return svg(s,noteT(v.note))},
 box(v){const d=[...v.data].sort((x,y)=>x-y),q=p=>{const i=(d.length-1)*p,lo=Math.floor(i);return d[lo]+(d[Math.ceil(i)]-d[lo])*(i-lo)},q1=q(.25),q2=q(.5),q3=q(.75),iq=q3-q1,lf=q1-1.5*iq,uf=q3+1.5*iq;
  const inn=d.filter(x=>x>=lf&&x<=uf),out=d.filter(x=>x<lf||x>uf);let a=d[0],b=d[d.length-1];if(v.fence){a=Math.min(a,lf);b=Math.max(b,uf)}const p=(b-a)*.06;a-=p;b+=p;
  const A=axes([a,b],[0,1],{xl:v.xl,noy:1});let s=A.s;const y=200;
  s+=`<line x1="${A.X(inn[0])}" x2="${A.X(q1)}" y1="${y}" y2="${y}" stroke="#fff" stroke-width="2"/><line x1="${A.X(q3)}" x2="${A.X(inn[inn.length-1])}" y1="${y}" y2="${y}" stroke="#fff" stroke-width="2"/>`;
  [inn[0],inn[inn.length-1]].forEach(x=>s+=`<line x1="${A.X(x)}" x2="${A.X(x)}" y1="${y-22}" y2="${y+22}" stroke="#fff" stroke-width="2"/>`);
  s+=`<rect x="${A.X(q1)}" y="${y-50}" width="${Math.max(3,A.X(q3)-A.X(q1))}" height="100" fill="rgba(36,191,224,.35)" stroke="${C.cy}" stroke-width="2.5" rx="4"/><line x1="${A.X(q2)}" x2="${A.X(q2)}" y1="${y-50}" y2="${y+50}" stroke="${C.ye}" stroke-width="3.5"/>`;
  out.forEach(x=>s+=`<circle cx="${A.X(x)}" cy="${y}" r="9" fill="${C.rd}" stroke="#fff" stroke-width="2"/><text class="lg" x="${A.X(x)}" y="${y-22}" text-anchor="middle" fill="${C.rd}">${fmtN(x)} outlier</text>`);
  if(v.fence){[lf,uf].forEach(x=>s+=`<line x1="${A.X(x)}" x2="${A.X(x)}" y1="${M.t+40}" y2="${H-M.b}" stroke="${C.or}" stroke-dasharray="5 5" stroke-width="2"/>`);const close=A.X(uf)-A.X(lf)<190;if(close)s+=`<text class="lg" x="${A.X(uf)+8}" y="${M.t+34}" fill="${C.or}">fences ${fmtN(lf)} – ${fmtN(uf)} (Q1 − 1.5·IQR, Q3 + 1.5·IQR)</text>`;else[[lf,"Q1 − 1.5·IQR",0],[uf,"Q3 + 1.5·IQR",1]].forEach(([x,l,i])=>s+=`<text class="lg" x="${A.X(x)+(i?6:-6)}" y="${M.t+34}" text-anchor="${i?"start":"end"}" fill="${C.or}">${l} = ${fmtN(x)}</text>`)}
  s+=`<text class="lg" x="${M.l+10}" y="${y+90}">Q1 ${fmtN(q1)} · median ${fmtN(q2)} · Q3 ${fmtN(q3)} · IQR ${fmtN(iq)}</text>`;
  return svg(s,noteT(v.note))},
 bars(v){const n=v.y.length,lo=Math.min(0,...v.y),hi=Math.max(...v.y,0);const A=axes([0,n],[lo,hi===lo?1:hi*1.15],{xl:v.xl,yl:v.yl,nox:1,yf:v.fmt==="pct"?(t=>Math.round(t*100)+"%"):null});let s=A.s;const bw=(W-M.l-M.r)/n;
  const f=x=>v.fmt==="pct"?(x*100).toFixed(0)+"%":v.fmt==="int"?Math.round(x):v.fmt==="1"?x.toFixed(1):v.fmt==="2"?x.toFixed(2):v.fmt==="none"?"":Number.isInteger(x)?x:x.toFixed(3);
  v.y.forEach((y,i)=>{const hl=(v.hl||[]).includes(i),x=M.l+i*bw+bw*.14,w=bw*.72,y0=A.Y(Math.max(0,y)),h=Math.abs(A.Y(y)-A.Y(0));const pk=v.pick,ok=pk&&(v.okI||[]).includes(i),bd=pk&&(v.badI||[]).includes(i);s+=`<rect class="gb${pk?" pk":""}" ${pk?`data-bar="${i}"`:""} x="${x}" y="${y0}" width="${w}" height="${Math.max(h,y?1:0)}" rx="4" fill="${ok?C.gr:bd?C.rd:hl?C.or:y<0?C.rd:C.cy}" opacity="${hl||ok||bd||!v.hl?1:.6}"/>`;if(pk)s+=`<rect class="pkh" data-bar="${i}" x="${M.l+i*bw}" y="${M.t}" width="${bw}" height="${H-M.b-M.t}" fill="transparent"/>`;
   if(n<=8&&v.fmt!=="none")s+=`<text class="bv" x="${x+w/2}" y="${y>=0?y0-8:y0+h+18}" text-anchor="middle">${f(y)}</text>`;
   if(n<=12||i%2===0)s+=`<text class="tk" x="${x+w/2}" y="${H-M.b+20}" text-anchor="middle">${esc(v.x[i])}</text>`});
  if(lo<0)s+=`<line x1="${M.l}" x2="${W-M.r}" y1="${A.Y(0)}" y2="${A.Y(0)}" stroke="#fff"/>`;
  return svg(s,noteT(v.note))},
 curve(v){const N=220,[a,b]=v.x,ys=v.fns.map(f=>Array.from({length:N+1},(_,i)=>f.f(a+(b-a)*i/N)));const ym=v.ymax||Math.max(...ys.flat())*1.15;const A=axes([a,b],[0,ym],{xl:v.xl,yl:v.yl});let s=A.s;
  const P=(k,from=a,to=b)=>{let p="";for(let i=0;i<=N;i++){const x=a+(b-a)*i/N;if(x<from-1e-9||x>to+1e-9)continue;p+=(p?"L":"M")+A.X(x).toFixed(1)+","+A.Y(Math.min(ym,ys[k][i])).toFixed(1)}return p};
  const area=(k,f,t,col,op)=>{const p=P(k,f,t);if(!p)return"";return `<path d="${p}L${A.X(Math.min(t,b))},${A.Y(0)}L${A.X(Math.max(f,a))},${A.Y(0)}Z" fill="${col}" opacity="${op}"/>`};
  if(v.bands){[[3,.12],[2,.2],[1,.35]].forEach(([k,o])=>s+=area(0,-k,k,C.cy,o));[[1,"68%"],[2,"95%"],[3,"99.7%"]].forEach(([k,l])=>s+=`<text class="lg" x="${A.X(k)+4}" y="${A.Y(npdf(k))-8}">±${k}σ: ${l}</text>`)}
  if(v.shade)s+=area(v.shadeFn?1:0,v.shade[0],v.shade[1],C.or,.45);
  v.fns.forEach((f,k)=>s+=`<path d="${P(k)}" fill="none" stroke="${f.c}" stroke-width="3.5"/>`);
  (v.marks||[]).forEach((m,i)=>s+=mark(A.X,m[1],m[0],m[2],i));
  if(v.pt)s+=`<line x1="${A.X(v.pt[0])}" x2="${A.X(v.pt[0])}" y1="${A.Y(0)}" y2="${A.Y(v.pt[1])}" stroke="${C.or}" stroke-dasharray="5 4" stroke-width="2"/><line x1="${M.l}" x2="${A.X(v.pt[0])}" y1="${A.Y(v.pt[1])}" y2="${A.Y(v.pt[1])}" stroke="${C.or}" stroke-dasharray="5 4" stroke-width="2"/><circle cx="${A.X(v.pt[0])}" cy="${A.Y(v.pt[1])}" r="8" fill="${C.or}" stroke="#fff" stroke-width="2"/><text class="bv" x="${A.X(v.pt[0])+14}" y="${A.Y(v.pt[1])-12}">${esc(v.pt[2])}</text>`;
  const lg=v.fns.filter(f=>f.label).map(f=>[f.label,f.c]);if(lg.length)s+=legend(lg,W-M.r-190,v.note?M.t+40:M.t+6);
  return svg(s,noteT(v.note))},
 scatter(v){const xs=v.pts.map(p=>p[0]),ys=v.pts.map(p=>p[1]);let xr=[Math.min(...xs),Math.max(...xs)],yr=v.yr||[Math.min(...ys),Math.max(...ys)];const px=(xr[1]-xr[0])*.08,py=(yr[1]-yr[0])*.1;xr=[xr[0]-px,xr[1]+px];if(!v.yr)yr=[yr[0]-py,yr[1]+py];
  const A=axes(xr,yr,{xl:v.xl,yl:v.yl});let s=A.s;
  if(v.hline!=null)s+=`<line x1="${M.l}" x2="${W-M.r}" y1="${A.Y(v.hline)}" y2="${A.Y(v.hline)}" stroke="${C.ye}" stroke-width="2.5" stroke-dasharray="7 5"/>`;
  if(v.resid&&(v.line||v.hline!=null))v.pts.forEach(p=>{const yh=v.resid===2||!v.line?v.hline:v.line[0]+v.line[1]*p[0];s+=`<line x1="${A.X(p[0])}" x2="${A.X(p[0])}" y1="${A.Y(p[1])}" y2="${A.Y(yh)}" stroke="${C.rd}" stroke-width="1.6" opacity=".8"/>`});
  v.pts.forEach(p=>s+=`<circle cx="${A.X(p[0]).toFixed(1)}" cy="${A.Y(p[1]).toFixed(1)}" r="5" fill="${C.cy}" opacity=".85"/>`);
  if(v.line){const[a,b]=v.line;s+=`<line x1="${A.X(xr[0])}" y1="${A.Y(a+b*xr[0])}" x2="${A.X(xr[1])}" y2="${A.Y(a+b*xr[1])}" stroke="${C.or}" stroke-width="3.5"/>`}
  return `<div class="clip">${svg(s,noteT(v.note))}</div>`},
 line(v){const n=Math.max(...v.series.map(x=>x.y.length));const all=v.series.flatMap(x=>x.y);let yr=v.yr||[Math.min(...all),Math.max(...all)];if(!v.yr){const p=(yr[1]-yr[0])*.08;yr=[yr[0]-p,yr[1]+p]}
  const A=axes([0,n-1],yr,{xl:v.xl,yl:v.yl});let s=A.s;
  if(v.split!=null){s+=`<rect x="${M.l}" y="${M.t}" width="${A.X(v.split)-M.l}" height="${H-M.b-M.t}" fill="rgba(36,191,224,.08)"/><rect x="${A.X(v.split)}" y="${M.t}" width="${W-M.r-A.X(v.split)}" height="${H-M.b-M.t}" fill="rgba(246,162,58,.12)"/><line x1="${A.X(v.split)}" x2="${A.X(v.split)}" y1="${M.t}" y2="${H-M.b}" stroke="${C.or}" stroke-width="2" stroke-dasharray="6 4"/><text class="lg" x="${M.l+10}" y="${H-M.b-12}" fill="${C.cy}">in-sample</text><text class="lg" x="${A.X(v.split)+8}" y="${H-M.b-12}" fill="${C.or}">out-of-sample</text>`}
  if(v.fillAbove!=null){const y=v.series[0].y;let p=`M${A.X(0)},${A.Y(v.fillAbove)}`;y.forEach((q,i)=>p+=`L${A.X(i)},${A.Y(q)}`);p+=`L${A.X(y.length-1)},${A.Y(v.fillAbove)}Z`;s+=`<path d="${p}" fill="rgba(246,162,58,.3)"/><rect x="${M.l}" y="${A.Y(v.fillAbove)}" width="${W-M.l-M.r}" height="${A.Y(0)-A.Y(v.fillAbove)}" fill="rgba(240,82,79,.18)"/><text class="lg" x="${A.X(n*.45)}" y="${A.Y(v.fillAbove)-30}" fill="${C.or}">idiosyncratic (diversifiable)</text><text class="lg" x="${A.X(n*.45)}" y="${A.Y(v.fillAbove/2)}" fill="${C.rd}">systematic (stays)</text>`}
  if(v.ref!=null)s+=`<line x1="${M.l}" x2="${W-M.r}" y1="${A.Y(v.ref)}" y2="${A.Y(v.ref)}" stroke="${C.ye}" stroke-width="2" stroke-dasharray="7 5"/>`;
  v.series.forEach(se=>{if(v.bars){const bw=Math.max(1,(W-M.l-M.r)/se.y.length-.5);se.y.forEach((q,i)=>s+=`<rect x="${A.X(i)}" y="${A.Y(Math.max(0,q))}" width="${bw}" height="${Math.abs(A.Y(q)-A.Y(0))}" fill="${q<0?C.rd:C.gr}"/>`)}else{const step=Math.max(1,Math.floor(se.y.length/500));let p="";se.y.forEach((q,i)=>{if(i%step===0||i===se.y.length-1)p+=(p?"L":"M")+A.X(i).toFixed(1)+","+A.Y(q).toFixed(1)});s+=`<path d="${p}" fill="none" stroke="${se.c}" stroke-width="3" stroke-linejoin="round"/>`}});
  const lg=v.series.filter(x=>x.label).map(x=>[x.label,x.c]);if(lg.length)s+=legend(lg);
  return svg(s,noteT(v.note))},
 venn(v){const cx1=235,cx2=365,cy=200,r=125;const hl=v.hl;
  let s=`<defs><clipPath id="cA"><circle cx="${cx1}" cy="${cy}" r="${r}"/></clipPath><clipPath id="cB"><circle cx="${cx2}" cy="${cy}" r="${r}"/></clipPath></defs><rect x="40" y="40" width="520" height="320" rx="18" fill="${hl==="c"?"rgba(246,162,58,.35)":"rgba(255,255,255,.04)"}" stroke="${C.mu}"/>`;
  s+=`<circle cx="${cx1}" cy="${cy}" r="${r}" fill="${hl==="u"||hl==="c"?(hl==="c"?"#1a1d22":"rgba(246,162,58,.55)"):"rgba(36,191,224,.25)"}" stroke="${C.cy}" stroke-width="3"/><circle cx="${cx2}" cy="${cy}" r="${r}" fill="${hl==="u"?"rgba(246,162,58,.55)":hl==="c"?"#1a1d22":"rgba(167,123,243,.25)"}" stroke="${C.pu}" stroke-width="3"/>`;
  if(hl==="c")s+=`<circle cx="${cx1}" cy="${cy}" r="${r}" fill="none" stroke="${C.cy}" stroke-width="3"/>`;
  if(hl==="ab")s+=`<g clip-path="url(#cA)"><circle cx="${cx2}" cy="${cy}" r="${r}" fill="rgba(246,162,58,.75)"/></g>`;
  s+=`<text class="vl" x="${cx1-60}" y="${cy-5}" text-anchor="middle">${esc(v.a)}</text><text class="vv" x="${cx1-60}" y="${cy+24}" text-anchor="middle">${(v.pa-v.pab).toFixed(2)}</text><text class="vl" x="${cx2+60}" y="${cy-5}" text-anchor="middle">${esc(v.b)}</text><text class="vv" x="${cx2+60}" y="${cy+24}" text-anchor="middle">${(v.pb-v.pab).toFixed(2)}</text><text class="vl" x="300" y="${cy-5}" text-anchor="middle">both</text><text class="vv" x="300" y="${cy+24}" text-anchor="middle">${v.pab.toFixed(2)}</text>`;
  const rest=(1-v.pa-v.pb+v.pab).toFixed(2);s+=`<text class="vl" x="70" y="345">neither: ${rest}</text>`;
  const cap={ab:"P(A ∩ B) = 0.45",u:"P(A ∪ B) = 0.55 + 0.60 − 0.45 = 0.70",c:"P(neither) = 1 − 0.70 = 0.30"}[hl]||"Sample space S (all days)";
  s+=`<text class="bv" x="300" y="400" text-anchor="middle">${cap}</text>`;return svg(s)},
 grid2(v){const T=v.v,rt=T.map(r=>r[0]+r[1]),ct=[T[0][0]+T[1][0],T[0][1]+T[1][1]],x0=150,y0=80,cw=140,rh=80;let s="";
  v.cols.concat(["Total"]).forEach((c,j)=>s+=`<text class="vl" x="${x0+cw*j+cw/2}" y="${y0-18}" text-anchor="middle">${esc(c)}</text>`);
  for(let i=0;i<3;i++){s+=`<text class="vl" x="${x0-14}" y="${y0+rh*i+rh/2+6}" text-anchor="end">${i<2?esc(v.rows[i]):"Total"}</text>`;for(let j=0;j<3;j++){const val=i<2&&j<2?T[i][j]:i<2?rt[i]:j<2?ct[j]:100,on=(v.hlr===i&&(v.hlc==null||v.hlc===j))&&j<2,rowOn=v.hlr===i;s+=`<rect x="${x0+cw*j+3}" y="${y0+rh*i+3}" width="${cw-6}" height="${rh-6}" rx="10" fill="${on&&v.hlc!=null?"rgba(246,162,58,.75)":rowOn?"rgba(36,191,224,.3)":"rgba(255,255,255,.06)"}" stroke="${rowOn?C.cy:"rgba(255,255,255,.12)"}"/><text class="vv" x="${x0+cw*j+cw/2}" y="${y0+rh*i+rh/2+10}" text-anchor="middle">${val}</text>`}}
  s+=`<text class="lg" x="${x0}" y="${y0+rh*3+34}">Counts out of 100 trading days</text>`;if(v.note)s+=`<text class="bv" x="300" y="${y0+rh*3+70}" text-anchor="middle">${esc(v.note)}</text>`;return svg(s)},
 dots(v){const cols=v.cols,sz=(W-60)/cols,rows=Math.ceil(v.n/cols);let s="",k=0;const colr=[];v.g.forEach(([n,c])=>{for(let i=0;i<n;i++)colr.push(c)});
  for(let i=0;i<v.n;i++){const r=Math.floor(i/cols),c=i%cols;s+=`<circle cx="${30+c*sz+sz/2}" cy="${20+r*sz*.95+sz/2}" r="${sz*.36}" fill="${colr[i]}"/>`}
  const ly=20+rows*sz*.95+18;v.g.forEach(([n,c,l],i)=>s+=`<g transform="translate(${30+(i%2)*280} ${ly+Math.floor(i/2)*24})"><circle cx="7" cy="7" r="7" fill="${c}"/><text class="lg" x="20" y="12">${esc(l)}</text></g>`);return svg(s)},
 heat(v){const n=v.rl.length,m=v.cl.length,mg=v.margins?1:0,x0=130,y0=60,cw=(W-x0-20)/(m+mg),ch=Math.min(70,(H-y0-40)/(n+mg));let s="";const mx=Math.max(...v.m.flat().map(Math.abs));
  v.cl.forEach((c,j)=>s+=`<text class="tk" x="${x0+cw*j+cw/2}" y="${y0-12}" text-anchor="middle">${esc(c)}</text>`);if(mg)s+=`<text class="tk" x="${x0+cw*m+cw/2}" y="${y0-12}" text-anchor="middle" fill="${C.or}">Row sum</text>`;
  v.m.forEach((row,i)=>{s+=`<text class="tk" x="${x0-10}" y="${y0+ch*i+ch/2+5}" text-anchor="end">${esc(v.rl[i])}</text>`;row.forEach((x,j)=>{const t=Math.abs(x)/mx,col=v.div?(x>=0?`rgba(246,162,58,${.15+.8*t})`:`rgba(36,191,224,${.15+.8*t})`):`rgba(167,123,243,${.12+.85*t})`,rg=(v.ring||[]).some(q=>q[0]===i&&q[1]===j);s+=`<rect x="${x0+cw*j+2}" y="${y0+ch*i+2}" width="${cw-4}" height="${ch-4}" rx="6" fill="${col}" opacity="${v.dim?.5:1}" stroke="${rg?"#fff":"none"}" stroke-width="3"/><text class="hv" x="${x0+cw*j+cw/2}" y="${y0+ch*i+ch/2+6}" text-anchor="middle">${x.toFixed(2)}</text>`});
   if(mg)s+=`<rect x="${x0+cw*m+2}" y="${y0+ch*i+2}" width="${cw-4}" height="${ch-4}" rx="6" fill="none" stroke="${C.or}" stroke-width="2"/><text class="hv" x="${x0+cw*m+cw/2}" y="${y0+ch*i+ch/2+6}" text-anchor="middle" fill="${C.or}">${row.reduce((a,b)=>a+b,0).toFixed(2)}</text>`});
  if(mg){s+=`<text class="tk" x="${x0-10}" y="${y0+ch*n+ch/2+5}" text-anchor="end" fill="${C.or}">Col sum</text>`;for(let j=0;j<m;j++){const cs=v.m.reduce((a,r)=>a+r[j],0);s+=`<rect x="${x0+cw*j+2}" y="${y0+ch*n+2}" width="${cw-4}" height="${ch-4}" rx="6" fill="none" stroke="${C.or}" stroke-width="2"/><text class="hv" x="${x0+cw*j+cw/2}" y="${y0+ch*n+ch/2+6}" text-anchor="middle" fill="${C.or}">${cs.toFixed(2)}</text>`}}
  if(v.div)s+=`<g transform="translate(${x0} ${H-30})"><rect width="14" height="14" rx="3" fill="${C.or}"/><text class="lg" x="20" y="12">positive ρ</text><rect x="130" width="14" height="14" rx="3" fill="${C.cy}"/><text class="lg" x="150" y="12">negative ρ</text></g>`;
  return svg(s)},
 ci(v){const k=v.ivs.length,all=v.ivs.flat().concat([v.mu]);let xr=v.xr||[Math.min(...all),Math.max(...all)];if(!v.xr){const p=(xr[1]-xr[0])*.15;xr=[xr[0]-p,xr[1]+p]}
  const A=axes(xr,[0,k+1],{xl:v.xl,noy:1});let s=A.s;s+=`<line x1="${A.X(v.mu)}" x2="${A.X(v.mu)}" y1="${M.t}" y2="${H-M.b}" stroke="${C.ye}" stroke-width="2.5" stroke-dasharray="6 4"/><text class="lg" x="${A.X(v.mu)+6}" y="${M.t+12}" fill="${C.ye}">${v.one?"estimate":"true mean"}</text>`;
  v.ivs.forEach((iv,i)=>{const y=A.Y(i+1),miss=!v.one&&(iv[0]>v.mu||iv[1]<v.mu),c=miss?C.rd:C.cy,th=v.one?8:4;s+=`<line x1="${A.X(iv[0])}" x2="${A.X(iv[1])}" y1="${y}" y2="${y}" stroke="${c}" stroke-width="${th}" stroke-linecap="round"/><circle cx="${A.X((iv[0]+iv[1])/2)}" cy="${y}" r="${v.one?9:4.5}" fill="#fff"/>`;if(v.one)s+=`<text class="bv" x="${A.X(iv[0])}" y="${y-22}" text-anchor="middle">${iv[0].toFixed(2)}%</text><text class="bv" x="${A.X(iv[1])}" y="${y-22}" text-anchor="middle">${iv[1].toFixed(2)}%</text><text class="lg" x="${A.X((iv[0]+iv[1])/2)}" y="${y+36}" text-anchor="middle">← margin of error 0.98% →</text>`});
  return svg(s,noteT(v.note))},
 frontier(v){const xr=[0,28],yr=[0,16];const A=axes(xr,yr,{xl:"Risk: volatility σ (%)",yl:"Expected return (%)"});let s=A.s;
  if(v.cloud){const sg=v.assets.map(a=>a[0]),mu=v.assets.map(a=>a[1]),R=[[1,.3,.25,.6,-.2],[.3,1,.8,.2,-.1],[.25,.8,1,.15,-.15],[.6,.2,.15,1,.05],[-.2,-.1,-.15,.05,1]],r=RNG(7),pts=[];
   for(let t=0;t<2600;t++){let w=mu.map(()=>r()**2.2),z=w.reduce((a,b)=>a+b,0);w=w.map(x=>x/z);let vv=0;for(let i=0;i<5;i++)for(let j=0;j<5;j++)vv+=w[i]*w[j]*R[i][j]*sg[i]*sg[j];pts.push([Math.sqrt(vv),w.reduce((a,x,i)=>a+x*mu[i],0)])}
   pts.forEach(p=>s+=`<circle cx="${A.X(p[0]).toFixed(1)}" cy="${A.Y(p[1]).toFixed(1)}" r="2.2" fill="${C.cy}" opacity=".35"/>`);
   if(v.ef){const so=[...pts].sort((a,b)=>a[0]-b[0]);let best=-1,ef=[];so.forEach(p=>{if(p[1]>best+.02){best=p[1];ef.push(p)}});const mv=ef[0];s+=`<path d="${ef.map((p,i)=>(i?"L":"M")+A.X(p[0]).toFixed(1)+","+A.Y(p[1]).toFixed(1)).join("")}" fill="none" stroke="${C.or}" stroke-width="4"/><circle cx="${A.X(mv[0])}" cy="${A.Y(mv[1])}" r="8" fill="${C.gr}" stroke="#fff" stroke-width="2"/><text class="lg" x="${A.X(mv[0])-12}" y="${A.Y(mv[1])+26}" text-anchor="middle" fill="${C.gr}">min variance</text><text class="lg" x="${A.X(ef[ef.length-1][0])-8}" y="${A.Y(ef[ef.length-1][1])-14}" text-anchor="end" fill="${C.or}">efficient frontier</text>`;
    if(v.pick){const p=ef.reduce((a,b)=>Math.abs(b[0]-v.pick)<Math.abs(a[0]-v.pick)?b:a);s+=`<circle cx="${A.X(p[0])}" cy="${A.Y(p[1])}" r="11" fill="${C.ye}" stroke="#fff" stroke-width="3"/><text class="bv" x="${A.X(p[0])-16}" y="${A.Y(p[1])-16}" text-anchor="end">Our pick: σ ${p[0].toFixed(1)}%, E[R] ${p[1].toFixed(1)}%</text>`}}}
  (v.curves||[]).forEach(([c,col,l],i)=>{s+=`<path d="${c.map((p,k)=>(k?"L":"M")+A.X(p[0]).toFixed(1)+","+A.Y(p[1]).toFixed(1)).join("")}" fill="none" stroke="${col}" stroke-width="3.5"/>`});
  if(v.curves)s+=legend(v.curves.map(c=>[c[2],c[1]]),W-M.r-130,M.t+6);
  v.assets.forEach(a=>s+=`<rect x="${A.X(a[0])-7}" y="${A.Y(a[1])-7}" width="14" height="14" fill="#fff" transform="rotate(45 ${A.X(a[0])} ${A.Y(a[1])})"/><text class="lg" x="${A.X(a[0])+12}" y="${A.Y(a[1])+5}">${esc(a[2])}</text>`);
  if(v.pt)s+=`<circle cx="${A.X(v.pt[0])}" cy="${A.Y(v.pt[1])}" r="10" fill="${C.ye}" stroke="#fff" stroke-width="3"/><text class="bv" x="${M.l+14}" y="${H-M.b-14}">${esc(v.pt[2])}</text>`;
  return svg(s,noteT(v.note))},
 payoff(v){const[a,b]=v.range,P=(legs,S)=>legs.reduce((t,l)=>t+(l.type==="stock"?l.pos*(S-l.S0):l.pos*((l.type==="call"?Math.max(S-l.K,0):Math.max(l.K-S,0))-l.prem)),0);
  const xs=Array.from({length:121},(_,i)=>a+(b-a)*i/120),ys=xs.map(S=>P(v.legs,S)),gy=v.ghost?xs.map(S=>P(v.ghost,S)):[];const all=ys.concat(gy);let lo=Math.min(...all,-5),hi=Math.max(...all,5);const p=(hi-lo)*.12;
  const A=axes([a,b],[lo-p,hi+p],{xl:v.xl,yl:"Profit at expiry (₹)"});let s=A.s;s+=`<line x1="${M.l}" x2="${W-M.r}" y1="${A.Y(0)}" y2="${A.Y(0)}" stroke="#fff" stroke-width="1.5"/>`;
  if(v.ghost)s+=`<path d="${xs.map((x,i)=>(i?"L":"M")+A.X(x)+","+A.Y(gy[i])).join("")}" fill="none" stroke="${C.mu}" stroke-width="2.5" stroke-dasharray="7 5"/>`;
  let pp=`M${A.X(a)},${A.Y(0)}`;xs.forEach((x,i)=>pp+=`L${A.X(x)},${A.Y(Math.max(0,ys[i]))}`);s+=`<path d="${pp}L${A.X(b)},${A.Y(0)}Z" fill="rgba(60,207,110,.25)"/>`;pp=`M${A.X(a)},${A.Y(0)}`;xs.forEach((x,i)=>pp+=`L${A.X(x)},${A.Y(Math.min(0,ys[i]))}`);s+=`<path d="${pp}L${A.X(b)},${A.Y(0)}Z" fill="rgba(240,82,79,.25)"/>`;
  s+=`<path d="${xs.map((x,i)=>(i?"L":"M")+A.X(x).toFixed(1)+","+A.Y(ys[i]).toFixed(1)).join("")}" fill="none" stroke="${C.or}" stroke-width="4"/>`;
  v.legs.filter(l=>l.K).forEach(l=>s+=`<line x1="${A.X(l.K)}" x2="${A.X(l.K)}" y1="${M.t}" y2="${H-M.b}" stroke="${C.ye}" stroke-dasharray="4 4"/><text class="lg" x="${A.X(l.K)+6}" y="${M.t+14}" fill="${C.ye}">K = ${l.K}</text>`);
  if(v.lbl)s+=`<text class="bv" x="${M.l+12}" y="${H-M.b-14}">${esc(v.lbl)}</text>`;if(v.ghost)s+=legend([["Stock alone",C.mu],["Stock + put",C.or]],W-M.r-150,M.t+30);
  return svg(s,noteT(v.note))},
 book(v){let s="";const mx=Math.max(...v.bids.map(b=>b[1]),...v.asks.map(a=>a[1])),cx=300,rh=58,y0=90,bw=150;
  s+=`<text class="vl" x="${cx-80}" y="${y0-16}" text-anchor="end" fill="${C.gr}">BIDS (buyers)</text><text class="vl" x="${cx+80}" y="${y0-16}" fill="${C.rd}">ASKS (sellers)</text>`;
  v.bids.forEach((b,i)=>{const w=b[1]/mx*bw;s+=`<text class="bv" x="${cx-14}" y="${y0+i*rh+30}" text-anchor="end">₹${b[0].toFixed(2)}</text><rect x="${cx-95-w}" y="${y0+i*rh}" width="${w}" height="${rh-12}" rx="6" fill="rgba(60,207,110,${i?.45:.9})"/><text class="lg" x="${cx-103-w}" y="${y0+i*rh+28}" text-anchor="end">${b[1]}k</text>`});
  v.asks.forEach((a,i)=>{const w=a[1]/mx*bw,eat=v.eat!=null&&i<=v.eat;s+=`<text class="bv" x="${cx+14}" y="${y0+i*rh+30}">₹${a[0].toFixed(2)}</text><rect x="${cx+95}" y="${y0+i*rh}" width="${w}" height="${rh-12}" rx="6" fill="rgba(240,82,79,${i?.45:.9})" ${eat?`stroke="${C.ye}" stroke-width="3"`:""}/><text class="lg" x="${cx+103+w}" y="${y0+i*rh+28}">${a[1]}k</text>`});
  s+=`<line x1="${cx}" x2="${cx}" y1="${y0-4}" y2="${y0+5*rh-12}" stroke="rgba(255,255,255,.15)"/>`;
  if(v.eat!=null)s+=`<path d="M${cx+272} ${y0+4} L${cx+272} ${y0+v.eat*rh+34}" stroke="${C.ye}" stroke-width="4" marker-end="url(#ar)"/><text class="lg" x="${cx+262}" y="${y0+v.eat*rh+64}" fill="${C.ye}" text-anchor="end">our order walks up the asks</text>`;
  s+=`<text class="lg" x="${cx}" y="${y0+5*rh+(v.eat!=null?40:20)}" text-anchor="middle">mid ₹96.00 · quantities in thousand shares</text>`;
  return svg(`<defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0L10,5L0,10z" fill="${C.ye}"/></marker></defs>`+s,noteT(v.note))},
 flow(v){const N={};v.nodes.forEach(n=>N[n[0]]=n);let s=`<defs><marker id="fa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#ccc"/></marker></defs>`;
  const bx=n=>({x:n[2]+40,y:n[3]+20});
  v.edges.forEach(([a,b,l])=>{const A=bx(N[a]),B=bx(N[b]),dx=B.x-A.x,dy=B.y-A.y,d=Math.hypot(dx,dy),ux=dx/d,uy=dy/d,ox=Math.abs(ux)>Math.abs(uy)?68:0,oy=Math.abs(ux)>Math.abs(uy)?0:42,x1=A.x+ux*(ox||Math.abs(uy)*10)+(ox?0:0),y1=A.y+uy*(oy||10),x2=B.x-ux*(ox||10),y2=B.y-uy*(oy||10);s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ccc" stroke-width="2.5" marker-end="url(#fa)"/><text class="lg" x="${(x1+x2)/2}" y="${(y1+y2)/2-8}" text-anchor="middle" fill="${C.ye}">${esc(l)}</text>`});
  v.nodes.forEach(n=>{const c=bx(n),ls=n[1].split("\n");s+=`<rect x="${c.x-68}" y="${c.y-40}" width="136" height="80" rx="14" fill="rgba(20,24,30,.95)" stroke="${n[4]}" stroke-width="3"/>${ls.map((l,i)=>`<text class="vl" x="${c.x}" y="${c.y+6+(i-(ls.length-1)/2)*22}" text-anchor="middle">${esc(l)}</text>`).join("")}`});
  s+=`<text class="lg" x="40" y="${H-20}" fill="${C.or}">top row: primary market (new shares) · bottom row: secondary market (trading)</text>`;
  return svg(s)},
 kpi(v){return `<div class="kpis">${v.items.map(([l,x,c])=>`<div class="kp" style="--c:${c}"><b>${esc(x)}</b><span>${esc(l)}</span></div>`).join("")}</div>`},
 timeline(v){let s="",x=40;const w=520;v.segs.forEach(([l,f,c])=>{s+=`<rect x="${x}" y="150" width="${w*f-6}" height="90" rx="14" fill="${c}" opacity=".85"/><text class="vl" x="${x+(w*f-6)/2}" y="202" text-anchor="middle" fill="#0d1114">${esc(l)}</text>`;x+=w*f});
  s+=`<text class="lg" x="300" y="280" text-anchor="middle">${esc(v.note||"")}</text><text class="bv" x="300" y="110" text-anchor="middle">Time flows left → right. Never let the right side leak into the left.</text><text class="lg" x="300" y="330" text-anchor="middle" fill="${C.rd}">✗ no random shuffles · ✗ no future data in features · ✗ no re-testing</text>`;return svg(s)},
 darts(v){const k=v.sets.length,R=k>1?80:150;let s="";v.sets.forEach((st,i)=>{const cx=k>1?100+i*200:300,cy=k>1?190:200;[1,.66,.33].forEach((f,j)=>s+=`<circle cx="${cx}" cy="${cy}" r="${R*f}" fill="${j===2?"rgba(240,82,79,.45)":"none"}" stroke="${C.mu}" stroke-width="2"/>`);const r=RNG(300+i);for(let t=0;t<14;t++){const x=cx+(st.bx+st.s*nrm(r))*R/4,y=cy+(st.by+st.s*nrm(r))*R/4;s+=`<circle cx="${x}" cy="${y}" r="5.5" fill="${st.c}" stroke="#fff" stroke-width="1.2"/>`}s+=`<text class="lg" x="${cx}" y="${cy+R+30}" text-anchor="middle" fill="${st.c}">${esc(st.l)}</text>`});
  s+=`<text class="bv" x="300" y="40" text-anchor="middle">Bullseye = true parameter · each dot = one estimate</text>`;return svg(s)},
 sml(v){const A=axes([0,2],[0,20],{xl:"Beta β",yl:"Expected return (%)"});let s=A.s;const f=b=>v.rf+b*(v.rm-v.rf);s+=`<line x1="${A.X(0)}" y1="${A.Y(f(0))}" x2="${A.X(2)}" y2="${A.Y(f(2))}" stroke="${C.or}" stroke-width="4"/><text class="lg" x="${A.X(1.75)}" y="${A.Y(f(1.75))+26}" fill="${C.or}" text-anchor="middle">Security Market Line</text>`;
  if(v.alpha)s+=`<line x1="${A.X(v.alpha)}" x2="${A.X(v.alpha)}" y1="${A.Y(f(v.alpha))}" y2="${A.Y(16)}" stroke="${C.gr}" stroke-width="4"/><text class="bv" x="${A.X(v.alpha)+12}" y="${A.Y(15.6)+10}" fill="${C.gr}">α = +1%</text><circle cx="${A.X(v.alpha)}" cy="${A.Y(f(v.alpha))}" r="6" fill="${C.or}"/><text class="lg" x="${A.X(v.alpha)+10}" y="${A.Y(f(v.alpha))+22}">CAPM: 15%</text>`;
  v.pts.forEach(p=>s+=`<circle cx="${A.X(p[0])}" cy="${A.Y(p[1])}" r="9" fill="${p[2]==="Our fund"?C.gr:C.cy}" stroke="#fff" stroke-width="2"/><text class="lg" x="${A.X(p[0])-12}" y="${A.Y(p[1])-14}" text-anchor="end">${esc(p[2])}</text>`);
  s+=`<text class="lg" x="${M.l+12}" y="${M.t+16}">E[R] = 6% + β × (12% − 6%)</text>`;return svg(s)}
};
function viz(v){if(!v)return"";try{return(VIZ[v.t]||(()=>""))(v)}catch(e){console.error(e,v);return""}}

/* =================== audio =================== */
const AU={c:null,s:true,v:false};
try{const a=JSON.parse(localStorage.getItem("quantexplorer-audio"));if(a){AU.s=a.s!==false;AU.v=!!a.v}}catch(e){}
function asave(){try{localStorage.setItem("quantexplorer-audio",JSON.stringify({s:AU.s,v:AU.v}))}catch(e){}}
function tone(f,t,d,v,type="sine",to){const c=AU.c,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(c.destination);o.start(t);o.stop(t+d+.05)}
function sfx(k){if(!AU.s)return;try{AU.c=AU.c||new(window.AudioContext||window.webkitAudioContext)();if(AU.c.state==="suspended")AU.c.resume();const t=AU.c.currentTime+.01;
 if(k==="pop")tone(880,t,.08,.06,"triangle",1200);
 else if(k==="ok"){[523,659,784,1047].forEach((f,i)=>tone(f,t+i*.08,.3,.08,"triangle"))}
 else if(k==="bad"){tone(220,t,.25,.09,"sawtooth",150)}
 else if(k==="whoosh"){tone(300,t,.4,.05,"sine",900)}
 else if(k==="star"){[784,988,1319].forEach((f,i)=>tone(f,t+i*.1,.4,.07,"sine"))}}catch(e){}}
function say(l){if(!AU.v||!("speechSynthesis" in window)||!l||l[0]==="sys")return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(l[1].replace(/[^\w\s.,?!%₹'’:;()\-+=×÷√σμβαρ]/g," "));const vs=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)),inn=vs.filter(v=>/IN/i.test(v.lang)),pool=inn.length?inn:vs;const fem=["r","m","s"].includes(l[0]);u.voice=pool.find(v=>fem?/female|tara|veena|isha|samantha|karen/i.test(v.name):/male|rishi|aman|daniel|alex/i.test(v.name))||pool[0]||null;u.rate=1.04;u.pitch=fem?1.1:.95;speechSynthesis.speak(u)}

/* =================== screens =================== */
function avHTML(sp,sz=40){const c=CAST[sp];return c.img?`<img class="av" style="width:${sz}px;height:${sz}px" src="${c.img}" alt="">`:`<b class="av ini" style="width:${sz}px;height:${sz}px;background:${c.c}">${c.n[0]}</b>`}
function members(lv){return["r","a",...Object.keys(JOIN).filter(k=>JOIN[k]<=lv)]}
function clock(lv,i){const t=(lv*41)%300+i*2+9*60+15;let h=Math.floor(t/60)%24,m=t%60;const ap=h>=12?"PM":"AM";h=h%12||12;return `${h}:${String(m).padStart(2,"0")} ${ap}`}
function msg(l,lv,i,nw){const[sp,text]=l,a2=typeof l[2]==="object"&&l[2]?l[2]:null,a3=l[3]||null,x=a2||a3?{def:[...(a2&&a2.def||[]),...(a3&&a3.def||[])],fx:(a2&&a2.fx)||(a3&&a3.fx)}:null;if(x&&!x.def.length)delete x.def;
 if(sp==="sys")return `<div class="sysm${nw?" nw":""}">${esc(text)}</div>`;
 const me=sp==="a",c=CAST[sp];let ex="";
 if(x&&x.def)ex+=`<div class="defs">${x.def.map(([a,b])=>`<div class="df"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join("")}</div>`;
 if(x&&x.fx)ex+=`<div class="fx">${esc(x.fx)}</div>`;
 return `<div class="m${me?" me":""}${nw?" nw":""}">${me?"":avHTML(sp)}<div class="mb"><div class="mh"><b style="color:${c.c||(sp==="r"?"#f6a23a":"#24bfe0")}">${esc(c.n)}</b><span>${clock(lv,i)}</span></div><p>${esc(text)}</p>${ex}</div></div>`}
const extraOf=l=>(l[2]&&typeof l[2]==="object")?l[2]:l[3];
function pollHTML(c,lv){const ord=order(4,lv+5),dis=S.ph!=="decide",okI=c.o.findIndex(o=>o[1]);
 return `<div class="m poll-m">${avHTML("m")}<div class="mb poll"><div class="mh"><b style="color:#a77bf3">Meera</b><span>${clock(lv,9)}</span></div><div class="ptag">📊 POLL · ${esc(c.topic)} · ${PTS[0]} POINTS</div><h4>${esc(c.q)}</h4><div class="opts">${ord.map((oi,k)=>{const o=c.o[oi],tr=S.tried.includes(oi)&&lv===S.lv,win=(dis&&oi===okI);return `<button class="po${tr?" wrong":""}${win?" right":""}" data-o="${oi}" ${dis||tr?"disabled":""}><i>${k+1}</i><span>${esc(o[0])}</span></button>`}).join("")}</div></div></div>`}
function wrongReplies(c,lv){return S.tried.map((oi,i)=>`<div class="m nw">${avHTML(i%2?"k":"m")}<div class="mb bad"><div class="mh"><b style="color:${i%2?"#24bfe0":"#a77bf3"}">${i%2?"Kabir":"Meera"}</b><span>${clock(lv,10+i)}</span></div><p>❌ Not quite. ${esc(c.o[oi][2])}</p></div></div>`).join("")}
function vizIndex(c){if(S.ph==="story"||S.ph==="decide")return -1;if(S.ph==="learn"||S.ph==="act")return c.vs.length-1;let k=-1;for(let i=0;i<=S.ln&&i<c.s.length;i++)if(typeof c.s[i][2]==="number")k=c.s[i][2];return k}
let VZT="chart";
function deskHTML(lv,c){const sv=solved(),tot=S.stars.reduce((a,b)=>a+(b||0),0),mem=members(Math.min(lv,L.length-1));
 return `<div class="desk"><div class="dk"><small>Assets under management</small><b>₹${aum(sv)} Cr</b></div><div class="dk"><small>Concepts unlocked</small><b>${sv} / ${L.length}</b></div><div class="dk"><small>Points</small><b>${S.sc}</b></div><div class="dk"><small>Stars</small><b>${tot} ★</b></div></div>
 <div class="team"><small>Team</small>${mem.map(k=>`<div class="tm">${avHTML(k,38)}<span><b>${CAST[k].full}</b><i>${CAST[k].role}</i></span></div>`).join("")}</div>
 <div class="secs">${Object.keys(SECS).map(k=>{const idx=L.map((l,i)=>l.sec===k?i:-1).filter(i=>i>=0),d=idx.filter(isDone).length;return `<div class="sb"><span style="color:${SECCOL[k]}">${k}</span><div><i style="width:${100*d/idx.length}%;background:${SECCOL[k]}"></i></div><em>${d}/${idx.length}</em></div>`}).join("")}</div></div>`}
function formulasHTML(){const dn=doneIdx();if(!dn.length)return `<p class="empty">Solve your first checkpoint to unlock formulas.</p>`;let h="",last="";for(const i of dn){const l=L[i];if(l.sec!==last){h+=`<h5 style="color:${SECCOL[l.sec]}">${esc(SECS[l.sec])}</h5>`;last=l.sec}h+=l.f.map(f=>`<div class="fr"><span>${esc(f)}</span><em>${i+1}</em></div>`).join("")}return `<div class="fl">${h}</div>`}
function panelHTML(c,lv,end){const k=end?-1:vizIndex(c),spec=end?{t:"kpi",items:[["AUM","₹"+aum(L.length)+" Cr","#3ccf6e"],["Concepts","37 / 37","#24bfe0"],["Points",String(S.sc),"#f6a23a"],["Stars",S.stars.reduce((a,b)=>a+(b||0),0)+" ★","#ffd166"]]}:k<0?c.v0:c.vs[k];
 const good=!end&&(S.ph==="solve"||S.ph==="learn"||S.ph==="act"),cap=end?"Summit reached":S.ph==="story"?"The problem":S.ph==="decide"?"Your call: what's the right move?":S.ph==="act"?(S.act&&S.act.done?"Activity complete":"Activity: your turn"):`Step ${k+1} of ${c.vs.length}`;
 const tabs=[["chart","Chart"],...(!end&&S.ph==="act"?[["act","Activity"]]:[]),["desk","Desk"],["fx","Formulas"],["gl","Glossary"]].map(([t,l])=>`<button class="${VZT===t?"on":""}" data-vz="${t}">${l}</button>`).join("");
 const body=VZT==="act"&&S.ph==="act"?actHTML(lv):VZT==="gl"?glossHTML(c,end):VZT==="desk"?deskHTML(lv,c):VZT==="fx"?formulasHTML():`<div class="chartw" key="${lv}-${k}">${viz(spec)}</div>`;
 const dots=end?"":c.vs.map((_,i)=>`<i class="${i<=k?"on":""}"></i>`).join("");
 return `<section class="vz"><div class="vz-h"><div><b>${({chart:"Live chart",act:"🎯 Activity",desk:"Summit Capital desk",fx:"Formula sheet",gl:"Glossary"})[VZT]||"Live chart"}</b><small>${esc(cap)}</small></div><div class="tabs">${tabs}</div></div><div class="vz-b">${body}</div><div class="vz-f ${end||good?"ok":"bad"}"><i></i><span>${end?"All systems green":esc(good?c.m[1]:c.m[0])}</span><span class="vd">${dots}</span></div></section>`}
function chatHTML(c,end){const lv=end?L.length:S.lv;let h="",i=0;
 const dl=(end||S.ph==="story")?S.ln:c.d.length-1;
 for(let j=0;j<=dl&&j<c.d.length;j++)h+=msg(c.d[j],lv,i++,(end||S.ph==="story")&&j===S.ln);
 if(!end&&S.ph!=="story"){h+=pollHTML(c,lv);h+=wrongReplies(c,lv);
  if(S.ph==="solve"||S.ph==="learn"||S.ph==="act"){const ok=c.o.find(o=>o[1]);h+=`<div class="m nw">${avHTML("r")}<div class="mb good"><div class="mh"><b style="color:#f6a23a">Riya</b><span>${clock(lv,14)}</span></div><p>✅ Correct: “${esc(ok[0])}”. +${PTS[Math.min(S.tried.length,3)]} points. Let's build it.</p></div></div>`;
   const sl=S.ph==="solve"?S.ln:c.s.length-1;for(let j=0;j<=sl;j++)h+=msg(c.s[j],lv,20+j,S.ph==="solve"&&j===S.ln);if(S.ph!=="solve")h+=actChat(lv)}}
 const mem=members(Math.min(lv,L.length-1));
 const nextLbl=end?(S.ln<c.d.length-1?"Next message":"See your results"):S.ph==="story"?(S.ln<c.d.length-1?"Next message":"Open the poll"):S.ph==="decide"?"Vote in the poll · keys 1–4":S.ph==="solve"?(S.ln<c.s.length-1?"Next step":"Start the activity"):S.ph==="act"?(S.act&&S.act.done?"Learn the concept":"Skip the activity"):"";
 return `<section class="tw"><div class="tw-h"><div class="gav">Σ</div><div class="gt"><b>Summit Capital</b><small>${end?"The Summit":`Checkpoint ${S.lv+1} · ${esc(c.t)}`} · ${esc(c.y)} · ${mem.length} members</small></div><div class="mems">${mem.map(k=>avHTML(k,30)).join("")}</div></div>
 <div class="tw-m" id="msgs">${h}</div>
 <div class="tw-i"><span>${S.ph==="decide"&&!end?"Pick an answer in the poll above":"Type a message"}</span>${S.ph==="decide"&&!end?`<em>${esc(nextLbl)}</em>`:`<button class="send${S.ph==="act"&&S.act&&!S.act.done?" skip":""}" id="nx">${esc(nextLbl)} ${S.ph==="act"&&S.act&&!S.act.done?"":"<kbd>Enter ↵</kbd>"}</button>`}</div></section>`+panelHTML(c,lv,end)}
/* =================== activities =================== */
const ACTPTS=m=>Math.max(5,20-5*m);
function newAct(){return{mist:0,done:false,sel:[],checked:false,ml:null,md:[],bad:null,tf:{},pr:0,badI:[],pts:0}}
const ATYPE={multi:"Select all that apply",match:"Match the columns",tf:"50-50 choice",pick:"Click the right column"};
function finishAct(){const A=S.act;if(A.done)return;A.done=true;A.pts=ACTPTS(A.mist);S.ap=S.ap||[];if(S.ap[S.lv]==null)S.sc+=A.pts;S.ap[S.lv]=Math.max(S.ap[S.lv]||0,A.pts);sfx("star");render()}
function actChat(lv){const a=ACTS[lv],A=S.act||{};let h=`<div class="m nw">${avHTML("m")}<div class="mb act-m"><div class="mh"><b style="color:#a77bf3">Meera</b><span>${clock(lv,30)}</span></div><div class="ptag">🎯 ACTIVITY · ${ATYPE[a.t].toUpperCase()} · UP TO 20 POINTS</div><p>${esc(a.q)}. It's on the right →</p></div></div>`;
 if(A.done)h+=`<div class="m nw">${avHTML("r")}<div class="mb ${A.skip?"":"good"}"><div class="mh"><b style="color:#f6a23a">Riya</b><span>${clock(lv,32)}</span></div><p>${A.skip?"Skipped for now. You can come back to it next time you climb.":`🎯 Activity done${A.mist?` with ${A.mist} slip${A.mist>1?"s":""}`:", no mistakes"}. +${A.pts} points.`} Now let's learn the concept.</p></div></div>`;
 return h}
function actHTML(lv){const a=ACTS[lv],A=S.act;let h=`<div class="act"><div class="act-h"><span class="act-t">${ATYPE[a.t]}</span><span class="act-p">${A.done?(A.skip?"Skipped":`+${A.pts} pts`):`${ACTPTS(A.mist)} pts available`}</span></div><h4>${esc(a.t==="pick"?a.rounds[Math.min(A.pr,a.rounds.length-1)][0]:a.q)}</h4>`;
 if(a.t==="multi"){const ord=order(a.opts.length,lv+11);h+=`<div class="ms">${ord.map(i=>{const o=a.opts[i],on=A.sel.includes(i),st=A.checked||A.done?(o[1]&&on?" ok":o[1]&&!on?" miss":!o[1]&&on?" no":""):"";return `<button class="msb${on?" on":""}${st}" data-ms="${i}" ${A.checked||A.done?"disabled":""}><i>${on?"✓":""}</i><span>${esc(o[0])}</span></button>`}).join("")}</div>`;
  if(A.done)h+=`<p class="act-ok">✓ All correct options found.</p>`;else if(A.checked)h+=`<p class="act-no">Not quite: green = correct, amber = missed, red = wrong.${a.hint?" Hint: "+esc(a.hint):""}</p><button class="btn sm" id="aretry">Try again</button>`;else h+=`<button class="btn sm" id="acheck" ${A.sel.length?"":"disabled"}>Check answer</button>`}
 else if(a.t==="match"){const n=a.pairs.length,ro=order(n,lv+3);h+=`<div class="mt"><div>${a.pairs.map((p,i)=>`<button class="mtb${A.md.includes(i)?" ok":""}${A.ml===i?" sel":""}${A.bad&&A.bad[0]===i?" no":""}" data-ml="${i}" ${A.md.includes(i)||A.done?"disabled":""}>${esc(p[0])}</button>`).join("")}</div><div>${ro.map(i=>`<button class="mtb r${A.md.includes(i)?" ok":""}${A.bad&&A.bad[1]===i?" no":""}" data-mr="${i}" ${A.md.includes(i)||A.done?"disabled":""}>${esc(a.pairs[i][1])}</button>`).join("")}</div></div><p class="act-n">${A.done?"✓ All pairs matched.":A.ml!=null?"Now click its partner on the right.":"Click an item on the left, then its partner on the right."}</p>`}
 else if(a.t==="tf"){h+=`<div class="tfs">${a.items.map((it,r)=>{const ch=A.tf[r];return `<div class="tfr"><span>${esc(it[0])}</span><div>${[1,2].map(k=>{const ci=k-1,picked=ch&&ch.includes(ci),ok=ci===it[3];return `<button class="tfb${picked?(ok?" ok":" no"):""}${ch&&ch.includes(it[3])&&ok?" ok":""}" data-tf="${r},${ci}" ${ch&&ch.includes(it[3])||A.done||picked?"disabled":""}>${esc(it[k])}</button>`}).join("")}</div></div>`}).join("")}</div>`;if(A.done)h+=`<p class="act-ok">✓ All rows answered.</p>`}
 else if(a.t==="pick"){const r=a.rounds[Math.min(A.pr,a.rounds.length-1)],okI=a.rounds.slice(0,A.pr).map(x=>x[1]);if(A.done)okI.push(r[1]);h+=`<div class="pkc">${VIZ.bars(Object.assign({},a.chart,{pick:!A.done,okI,badI:A.badI}))}</div><p class="act-n">${A.done?"✓ All rounds done.":`Round ${A.pr+1} of ${a.rounds.length}`}${A.badI.length&&!A.done?" · not that one, try again":""}</p>`}
 return h+`</div>`}
function actToggle(i){const A=S.act;if(A.done||A.checked)return;A.sel=A.sel.includes(i)?A.sel.filter(x=>x!==i):[...A.sel,i];sfx("pop");render()}
function actCheck(){const A=S.act,a=ACTS[S.lv],ok=a.opts.every((o,i)=>!!o[1]===A.sel.includes(i));if(ok)return finishAct();A.mist++;A.checked=true;sfx("bad");render()}
function actLeft(i){S.act.ml=i;S.act.bad=null;sfx("pop");render()}
function actRight(j){const A=S.act;if(A.ml==null)return;if(A.ml===j){A.md.push(j);A.ml=null;A.bad=null;sfx("ok");if(A.md.length===ACTS[S.lv].pairs.length)return finishAct()}else{A.bad=[A.ml,j];A.mist++;A.ml=null;sfx("bad")}render()}
function actTf(r,ci){const A=S.act,it=ACTS[S.lv].items[r];(A.tf[r]||(A.tf[r]=[])).push(ci);if(ci===it[3])sfx("ok");else{A.mist++;sfx("bad")}if(ACTS[S.lv].items.every((x,k)=>A.tf[k]&&A.tf[k].includes(x[3])))return finishAct();render()}
function actBar(i){const A=S.act;if(!A||A.done||S.ph!=="act")return;const a=ACTS[S.lv],r=a.rounds[A.pr];if(i===r[1]){A.badI=[];A.pr++;sfx("ok");if(A.pr>=a.rounds.length){A.pr=a.rounds.length-1;return finishAct()}}else{if(!A.badI.includes(i)){A.badI.push(i);A.mist++}sfx("bad")}render()}
/* glossary */
function glossHTML(c,end){const seen=new Map(),add=l=>{const a=typeof l[2]==="object"&&l[2]?l[2]:null,b=l[3];[a,b].forEach(x=>x&&x.def&&x.def.forEach(([t,d])=>{if(!seen.has(t))seen.set(t,d)}))};
 doneIdx().forEach(i=>[...L[i].d,...L[i].s].forEach(add));
 if(!end&&S.lv<L.length&&!isDone(S.lv)){const cc=L[S.lv];cc.d.slice(0,S.ph==="story"?S.ln+1:cc.d.length).forEach(add)}
 const items=[...seen].sort((a,b)=>a[0].localeCompare(b[0]));
 if(!items.length)return `<p class="empty">Definitions from the chat collect here.</p>`;
 return `<div class="gl"><input id="gq" type="search" placeholder="Search ${items.length} terms" aria-label="Search the glossary"><div id="gll">${items.map(([t,d])=>`<div class="gi"><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join("")}</div></div>`}
document.addEventListener("input",e=>{if(e.target.id!=="gq")return;const q=e.target.value.toLowerCase();document.querySelectorAll("#gll .gi").forEach(g=>g.style.display=g.textContent.toLowerCase().includes(q)?"":"none")});
function labHTML(c,i){if(!c.lab)return"";const st=LABV[i]||(LABV[i]=Object.fromEntries(c.lab.p.map(p=>[p[0],p[5]])));return `<div class="lab"><div class="lab-h">🧪 Try it yourself</div>${c.lab.p.map(([k,l,a,b,s])=>`<label><span>${esc(l)}</span><input type="range" min="${a}" max="${b}" step="${s}" value="${st[k]}" data-k="${k}" data-i="${i}"><output>${st[k]}</output></label>`).join("")}</div>`}
const LABV={};
function labChart(c,i){const st=LABV[i]||Object.fromEntries(c.lab.p.map(p=>[p[0],p[5]]));return viz(c.lab.f(st))}
function lessonBody(c,i){return `<div class="ls-l"><div class="card nw">${esc(c.ln)}</div><div class="card nw" style="animation-delay:.1s">${c.pts.map(p=>`<div class="bul"><i></i><span>${esc(p)}</span></div>`).join("")}</div><div class="card fxc nw" style="animation-delay:.18s"><b>Formulas</b>${c.f.map(f=>`<code>${esc(f)}</code>`).join("")}</div></div>
 <div class="ls-r"><div class="card chc nw" style="animation-delay:.22s"><div id="labc${i}">${c.lab?labChart(c,i):viz(c.vs[c.vs.length-1])}</div>${labHTML(c,i)}</div><div class="card note nw" style="animation-delay:.3s"><b>Note:</b> ${esc(c.note)}</div></div>`}
function learnHTML(c){const st=S.stars[S.lv]||0;
 return `<div class="lhead"><img class="lav" src="${["img/mentor.jpg","img/sir.jpg"][S.lv%2]}" alt=""><div><small>${esc(SECS[c.sec])}</small><h1>Let’s learn: ${esc(c.topic)}</h1><p><span class="k">✓ Solved</span> · ${stars(st)} · +${PTS[Math.min(S.tried.length,3)]} points</p></div></div>
 <div class="lesson">${lessonBody(c,S.lv)}</div>
 <div class="bar"><button class="btn" id="nc">${S.lv+1<L.length?"Next checkpoint ▸":"Climb to the summit ▸"}</button><span class="hint">Enter ↵</span></div>`}
function introHTML(){const sv=load(),has=sv&&sv.lv>=0;
 return `<div class="host"><img src="img/satyaki.jpg" alt="Satyaki Das"><div class="cap"><b>Satyaki Das</b><span>Educator · Innovation in Education</span></div></div>
 <div class="ititle"><small>Presenting</small><h1>Quant Finance</h1><h2>Be a Quant Explorer</h2><div class="trail">${Object.keys(SECS).map(k=>`<i style="background:${SECCOL[k]}"></i>`).join("<u></u>")}</div>
 <p class="card">Riya and Arjun sold their trekking startup. Now they're starting <b class="k">Summit Capital</b>, a small quant fund. Every problem they hit is a checkpoint: discuss it in the team chat, vote on the answer, watch the chart change, then learn the concept. <b class="k">37 checkpoints</b> cover <b class="k">6 statistics lectures</b> and <b class="k">5 finance lectures</b>, from mean and median to Black-Scholes.</p>
 <div class="ibtns">${has?`<button class="btn" id="go">${sv.lv>=L.length?"See the summit":`Continue at checkpoint ${sv.lv+1}`}</button><button class="btn g" id="ns">Start over</button>`:`<button class="btn" id="go">Start the climb ▸</button>`}<button class="btn g" id="mp0">Trail map</button></div></div>`}
function resultsHTML(){const tot=S.stars.reduce((a,b)=>a+(b||0),0);
 return `<div class="lhead"><img class="lav" src="img/riya.jpg" alt=""><div><small>Summit Capital · Year 4</small><h1>You reached the summit</h1><p><span class="k">${S.sc} / ${L.length*50} points</span> · ${tot} / ${L.length*3} stars · ${L.length} concepts unlocked</p></div></div>
 <div class="card res">${L.map((l,i)=>`<button class="rs" data-rv="${i}"><span style="color:${SECCOL[l.sec]}">${i+1}</span> ${esc(l.topic)}<br>${stars(S.stars[i]||0)}</button>`).join("")}</div>
 <div class="bar"><button class="btn" id="rs">Climb again</button><button class="btn g" id="mp2">Revise on the trail map</button></div>`}
function hudHTML(){let h="";if(!HOME&&S.lv>=0){const cp=Math.min(S.lv+1,L.length),c=L[Math.min(S.lv,L.length-1)];h+=`<span class="chip">Checkpoint <em>${cp}/${L.length}</em></span><span class="chip sec" style="--c:${SECCOL[c.sec]}">${S.lv>=L.length?"Summit":esc(c.sec[0]==="S"?"Statistics L"+c.sec[1]:"Finance L"+c.sec[1])}</span><span class="chip">★ <em>${S.sc}</em></span>`}
 const ib=(id,lab,ic,pr)=>`<button class="ib" id="${id}" title="${lab}" aria-label="${lab}"${pr!=null?` aria-pressed="${pr}"`:""}><svg viewBox="0 0 24 24">${ic}</svg></button>`;
 h+=ib("mp","Trail map",'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>')+ib("sf","Sound effects",'<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',AU.s)+ib("vo","Read messages aloud",'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',AU.v)+ib("fs","Full screen",'<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>');
 $("hud").innerHTML=h}

/* =================== flow =================== */
let bgCur="",bgI=0;
function setBg(n){if(n===bgCur)return;bgCur=n;const d=$("bgs").children;bgI^=1;d[bgI].style.backgroundImage=`url(img/${n}.jpg)`;d[bgI].classList.add("on");d[bgI^1].classList.remove("on")}
function render(){const m=$("main");
 if(HOME||S.lv<0){setBg("cliff");m.className="intro";m.innerHTML=introHTML()}
 else if(S.lv>=L.length){setBg("summit");const done=S.ln>=END.d.length;m.className=done?"learn":"chat";m.innerHTML=done?resultsHTML():chatHTML(END,true)}
 else{const c=L[S.lv];setBg(c.bg);m.className=S.ph==="learn"?"learn":"chat";m.innerHTML=S.ph==="learn"?learnHTML(c):chatHTML(c)}
 fitLesson($("main"));const ms=$("msgs");if(ms)ms.scrollTop=ms.scrollHeight;$("shade").className="shade "+(HOME||S.lv<0?"l":"full");hudHTML();if(!HOME&&S.lv>=0)save()}
function cur(){return S.lv>=L.length?END:L[S.lv]}
function next(){if(!$("tc").hidden){hideCard();return}if(S.lv<0)return;
 if(S.lv>=L.length){if(S.ln<END.d.length){S.ln++;sfx("pop");render();if(S.ln<END.d.length)say(END.d[S.ln])}return}
 const c=L[S.lv];
 if(S.ph==="story"){if(S.ln<c.d.length-1){S.ln++;sfx("pop");render();say(c.d[S.ln])}else{S.ph="decide";sfx("whoosh");render()}}
 else if(S.ph==="solve"){if(S.ln<c.s.length-1){S.ln++;sfx("pop");render();say(c.s[S.ln])}else{S.ph="act";S.act=newAct();VZT="act";sfx("whoosh");render()}}
 else if(S.ph==="act"){if(!S.act||!S.act.done){if(!S.act)S.act=newAct();S.act.done=true;S.act.skip=true;S.act.pts=0;render();return}S.ph="learn";sfx("star");render()}
 else if(S.ph==="learn"){S.lv++;S.ph="story";S.ln=0;S.tried=[];VZT="chart";render();showCard()}}
function pick(oi){const c=L[S.lv];if(S.ph!=="decide"||S.tried.includes(oi))return;
 if(c.o[oi][1]){const n=Math.min(S.tried.length,3);if(!isDone(S.lv))S.sc+=PTS[n];S.stars[S.lv]=Math.max(S.stars[S.lv]||0,STARS[n]);S.ph="solve";S.ln=0;sfx("ok");render();say(c.s[0])}
 else{S.tried.push(oi);sfx("bad");render()}}
function start(lv){HOME=false;S.lv=lv;S.act=null;S.ph="story";S.ln=0;S.tried=[];VZT="chart";render();showCard()}
let tcT;
function showCard(){const end=S.lv>=L.length,c=cur();$("tcb").style.backgroundImage=`url(img/${c.bg}.jpg)`;
 let p="";for(let i=0;i<L.length;i++)p+=`<i class="${i===S.lv?"c":isDone(i)?"d":""}" style="--c:${SECCOL[L[i].sec]}"></i>`;
 $("tcs").innerHTML=`<div class="tcin"><small>${end?"FINAL CLIMB":`CHECKPOINT ${String(S.lv+1).padStart(2,"0")} / ${L.length}`}</small>${end?"":`<div class="tsec" style="color:${SECCOL[c.sec]}">${esc(SECS[c.sec])}</div>`}<h2>${esc(c.t)}</h2>${end?"":`<span class="tp">${esc(c.topic)}</span>`}<p>${esc(c.y)} · ${esc(c.w)}</p><div class="prog">${p}</div><p class="tap">Tap or press Enter</p></div>`;
 $("tc").hidden=false;sfx("whoosh");clearTimeout(tcT);tcT=setTimeout(hideCard,4800)}
function hideCard(){if($("tc").hidden)return;$("tc").hidden=true;clearTimeout(tcT);const c=cur();if(S.ln===0&&(S.ph==="story"))say(c.d[0])}
function fitLesson(root){if(!root)return;const l=root.querySelector(".ls-l"),r=root.querySelector(".ls-r");if(!l||!r)return;const over=e=>e.scrollHeight-e.clientHeight>1;
 let f=20;l.querySelectorAll(".card").forEach(c=>c.style.fontSize="");while(over(l)&&f>14){f-=.5;l.querySelectorAll(".card").forEach(c=>c.style.fontSize=f+"px");l.querySelectorAll(".fxc code").forEach(c=>c.style.fontSize=(f-3)+"px")}
 let m=350;const sv=()=>r.querySelectorAll(".chc svg.ch").forEach(g=>g.style.maxHeight=m+"px");sv();while(over(r)&&m>220){m-=10;sv()}let nf=18;while(over(r)&&nf>14){nf-=.5;r.querySelectorAll(".note,.lab label").forEach(c=>c.style.fontSize=nf+"px")}}
function openDlg(h,cls){$("dlg").className=cls||"";$("dbox").innerHTML=h+`<div class="dclose"><button class="btn g" id="cl">Close</button></div>`;if(!$("dlg").open)$("dlg").showModal();fitLesson($("dbox"))}
function mapHTML(){const sv=solved(),PR=8,P=L.map((l,i)=>{const r=Math.floor(i/PR),c=i%PR;return[r%2?92-c*12:8+c*12,14+r*19]});
 let path=P.map((p,i)=>(i?"L":"M")+p[0]*13+","+p[1]*5).join(" ");
 return `<h2>Trail map</h2><p class="mp-s">${sv} of ${L.length} checkpoints solved. Click any checkpoint to play it, in any order. Solved ones can also be revised.</p><div class="map"><svg viewBox="0 0 1300 500" preserveAspectRatio="none"><path d="${path}" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="4" stroke-dasharray="10 9"/></svg>${L.map((l,i)=>`<button class="mpn${isDone(i)?" d":""}${!HOME&&i===S.lv?" c":""}" style="left:${P[i][0]}%;top:${P[i][1]}%;--c:${SECCOL[l.sec]}" data-mp="${i}" title="${esc(l.topic)}"><b>${i+1}</b><span>${esc(l.t)}</span></button>`).join("")}</div><div class="mleg">${Object.keys(SECS).map(k=>`<span><i style="background:${SECCOL[k]}"></i>${esc(SECS[k].split(": ")[1])}</span>`).join("")}</div>`}
function mapPick(i){const c=L[i],d=isDone(i);openDlg(`<p class="rv-k" style="color:${SECCOL[c.sec]}">Checkpoint ${i+1} of ${L.length} · ${esc(SECS[c.sec])}</p><h2>${esc(c.t)}</h2><p class="mp-s">${esc(c.topic)}${d?` · ${stars(S.stars[i])}`:" · not solved yet"}</p><div class="mpk"><button class="btn" data-play="${i}">${d?"Play it again":"Play this checkpoint"} ▸</button>${d?`<button class="btn g" data-rv="${i}">Revise the lesson</button>`:""}<button class="btn g" id="mpb">‹ Back to the map</button></div>${!d&&doneIdx().filter(j=>j<i).length<i?`<p class="mp-s">You can jump ahead. Earlier checkpoints stay open on the map whenever you want them.</p>`:""}`,"mk")}
function revise(i){const c=L[i];openDlg(`<p class="rv-k" style="color:${SECCOL[c.sec]}">Checkpoint ${i+1} · ${esc(SECS[c.sec])}</p><h2>${esc(c.topic)}</h2><div class="lesson dlgl">${lessonBody(c,"r"+i)}</div>`,"rv")}
document.addEventListener("input",e=>{const t=e.target;if(t.type!=="range")return;const i=t.dataset.i,ci=String(i).startsWith("r")?+i.slice(1):+i,c=L[ci];const st=LABV[i]||(LABV[i]=Object.fromEntries(c.lab.p.map(p=>[p[0],p[5]])));st[t.dataset.k]=+t.value;t.nextElementSibling.textContent=t.value;$("labc"+i).innerHTML=labChart(c,i);fitLesson(t.closest("dialog")||$("main"))});
document.addEventListener("click",e=>{const t=e.target.closest("button,[data-rv],[data-bar]");if(!t){if(!$("tc").hidden&&e.target.closest("#tc"))hideCard();return}const id=t.id;
 if(t.dataset.o!=null)return pick(+t.dataset.o);
 if(t.dataset.bar!=null)return actBar(+t.dataset.bar);
 if(t.dataset.ms!=null)return actToggle(+t.dataset.ms);
 if(t.dataset.ml!=null)return actLeft(+t.dataset.ml);
 if(t.dataset.mr!=null)return actRight(+t.dataset.mr);
 if(t.dataset.tf!=null){const[a,b]=t.dataset.tf.split(",");return actTf(+a,+b)}
 if(id==="acheck")return actCheck();
 if(id==="aretry"){S.act.checked=false;S.act.sel=[];render();return}
 if(t.dataset.vz){VZT=t.dataset.vz;sfx("pop");render();return}
 if(t.dataset.rv!=null)return revise(+t.dataset.rv);
 if(id==="go"){HOME=false;if(S.lv<0)start(0);else{render();if(S.lv<L.length)showCard()}return}
 if(t.dataset.play!=null){$("dlg").close();return start(+t.dataset.play)}
 if(t.dataset.mp!=null)return mapPick(+t.dataset.mp);
 if(id==="ns"){S=fresh();start(0);save();return}
 if(id==="nx"||id==="nc")return next();
 if(id==="rs"){S=fresh();start(0);return}
 if(id==="mp"||id==="mp0"||id==="mp2")return openDlg(mapHTML());
 if(id==="cl")return $("dlg").close();
 if(id==="mpb")return openDlg(mapHTML());
 if(id==="sf"){AU.s=!AU.s;asave();hudHTML();return}
 if(id==="vo"){AU.v=!AU.v;asave();if(!AU.v&&window.speechSynthesis)speechSynthesis.cancel();hudHTML();return}
 if(id==="fs"){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{});return}});
$("tc").addEventListener("click",hideCard);
document.addEventListener("keydown",e=>{if($("dlg").open||e.target.tagName==="INPUT")return;if(e.key==="Enter"||e.key===" "||e.key==="ArrowRight"){if(document.activeElement&&document.activeElement.classList.contains("po"))return;e.preventDefault();if(HOME||S.lv<0){$("go").click();return}if(S.lv>=L.length&&S.ln>=END.d.length)return;if(S.ph==="act"&&S.act&&!S.act.done)return;next()}
 else if(/^[1-4]$/.test(e.key)&&S.ph==="decide"&&S.lv>=0&&S.lv<L.length){const b=document.querySelectorAll(".po")[+e.key-1];if(b&&!b.disabled)b.click()}
 else if(e.key==="m"||e.key==="M")openDlg(mapHTML())});
function fit(){const s=Math.min(innerWidth/1600,innerHeight/900);document.documentElement.style.setProperty("--s",s)}
addEventListener("resize",fit);fit();document.fonts&&document.fonts.ready.then(()=>{fitLesson($("main"));if($("dlg").open)fitLesson($("dbox"))});
S=load()||fresh();HOME=true;render();
