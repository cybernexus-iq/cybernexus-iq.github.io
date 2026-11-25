/* Visual helpers: SVG concept diagrams, interactive canvas globe, gauges, charts. */
(function(){
'use strict';
const A = window.App;
const C = {navy:'#071426', mid:'#0B1F3A', elec:'#1677FF', cyan:'#00D9FF', purp:'#8057FF', white:'#FFFFFF', grey:'#9AAAC0', line:'#26508A', ok:'#22D3A6', warn:'#FFB020', danger:'#FF4D6D'};
A.C = C;

function wrap(txt, max){ const w=String(txt).split(' '); const out=[]; let cur=''; for(const x of w){ if((cur+' '+x).trim().length>max && cur){ out.push(cur); cur=x; } else cur=(cur+' '+x).trim(); } if(cur) out.push(cur); return out; }
function label(x, y, txt, opt){ opt=opt||{}; const lines=wrap(txt, opt.max||16); const lh=opt.lh||17; const y0=y-(lines.length-1)*lh/2;
  return `<text x="${x}" y="${y0}" text-anchor="middle" dominant-baseline="middle" fill="${opt.fill||C.white}" font-size="${opt.size||14}" font-weight="${opt.w||600}" font-family="inherit">${lines.map((l,i)=>`<tspan x="${x}" dy="${i?lh:0}">${A.esc(l)}</tspan>`).join('')}</text>`; }

/* Concept diagrams. d = {t, n:[pairs], c:caption} */
A.diagram = function(d){
  const L=x=>A.L(x); const rtl=A.lang==='ar'; let s='', W=760, H=300;
  const defs=`<defs><linearGradient id="dg" x1="0" x2="1"><stop offset="0" stop-color="${C.elec}"/><stop offset="1" stop-color="${C.cyan}"/></linearGradient><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${C.cyan}"/></marker></defs>`;
  const n=d.n;
  if(d.t==='flow'){
    const k=n.length; W=Math.max(760,k*150); H=200; const bw=(W-40)/k-28;
    n.forEach((x,i)=>{ const idx = rtl? k-1-i : i; const cx=20+idx*((W-40)/k)+((W-40)/k)/2;
      s+=`<rect x="${cx-bw/2}" y="60" width="${bw}" height="80" rx="12" fill="${C.mid}" stroke="${i===k-1?C.purp:C.line}" stroke-width="1.5"/>`;
      s+=`<circle cx="${cx-bw/2+16}" cy="76" r="10" fill="url(#dg)"/><text x="${cx-bw/2+16}" y="77" text-anchor="middle" dominant-baseline="middle" font-size="11" font-weight="700" fill="${C.navy}">${i+1}</text>`;
      s+=label(cx, 104, L(x), {max:14});
      if(i<k-1){ const nx = rtl? cx-((W-40)/k) : cx+((W-40)/k); const x1 = rtl? cx-bw/2-2 : cx+bw/2+2; const x2 = rtl? nx+bw/2+6 : nx-bw/2-6; s+=`<line x1="${x1}" y1="100" x2="${x2}" y2="100" stroke="${C.cyan}" stroke-width="2" marker-end="url(#ar)"/>`; }
    });
  } else if(d.t==='cycle'){
    W=760; H=420; const cx=W/2, cy=H/2, R=150, k=n.length;
    s+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.line}" stroke-dasharray="4 6"/>`;
    s+=label(cx, cy, L(d.c||['دورة','Cycle']), {fill:C.grey, size:13, max:18});
    n.forEach((x,i)=>{ const a=-Math.PI/2 + (rtl?-1:1)*i*2*Math.PI/k; const px=cx+R*Math.cos(a), py=cy+R*Math.sin(a);
      const a2=-Math.PI/2 + (rtl?-1:1)*(i+.5)*2*Math.PI/k; const ax=cx+R*Math.cos(a2), ay=cy+R*Math.sin(a2);
      s+=`<circle cx="${ax}" cy="${ay}" r="4" fill="${C.cyan}"/>`;
      s+=`<rect x="${px-68}" y="${py-26}" width="136" height="52" rx="26" fill="${C.mid}" stroke="${i%2?C.purp:C.elec}" stroke-width="1.6"/>`;
      s+=label(px, py, L(x), {max:14, size:13});
    });
  } else if(d.t==='layers'){
    const k=n.length; W=760; H=60+k*58;
    n.forEach((x,i)=>{ const w=W-80-i*70; const y=30+i*58; const op=0.25+0.75*(i/(k-1||1));
      s+=`<rect x="${(W-w)/2}" y="${y}" width="${w}" height="46" rx="10" fill="rgba(22,119,255,${(0.1+0.25*op).toFixed(2)})" stroke="${i===k-1?C.cyan:C.line}"/>`;
      s+=label(W/2, y+23, L(x), {max:40, size:14});
    });
  } else if(d.t==='triad'){
    W=760; H=400; const P=[[W/2,60],[W/2-210,330],[W/2+210,330]];
    s+=`<polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="rgba(22,119,255,.08)" stroke="url(#dg)" stroke-width="2.5"/>`;
    s+=`<image href="assets/brand/emblem.svg" x="${W/2-42}" y="${215-48}" width="84" height="84" opacity=".9"/>`;
    n.forEach((x,i)=>{ const [px,py]=P[i]; s+=`<circle cx="${px}" cy="${py}" r="48" fill="${C.mid}" stroke="${[C.cyan,C.elec,C.purp][i]}" stroke-width="2"/>`; s+=label(px, py, L(x), {max:12, size:13}); });
  } else if(d.t==='hub'){
    W=760; H=420; const cx=W/2, cy=H/2, k=n.length-1, R=160;
    n.slice(1).forEach((x,i)=>{ const a=-Math.PI/2+i*2*Math.PI/k; const px=cx+R*1.25*Math.cos(a), py=cy+R*Math.sin(a);
      s+=`<line x1="${cx}" y1="${cy}" x2="${px}" y2="${py}" stroke="${C.line}" stroke-width="1.5"/>`;
      s+=`<rect x="${px-72}" y="${py-24}" width="144" height="48" rx="10" fill="${C.mid}" stroke="${i%2?C.purp:C.elec}"/>`; s+=label(px, py, L(x), {max:16, size:13}); });
    s+=`<circle cx="${cx}" cy="${cy}" r="62" fill="url(#dg)" opacity=".95"/>`+label(cx, cy, L(n[0]), {max:12, size:14, fill:C.navy, w:800});
  } else if(d.t==='compare'){
    W=760; H=260; const cols=rtl?[[400,n[0],n[1],C.cyan],[20,n[2],n[3],C.purp]]:[[20,n[0],n[1],C.cyan],[400,n[2],n[3],C.purp]];
    cols.forEach(([x,t,b,col])=>{ s+=`<rect x="${x}" y="20" width="340" height="220" rx="14" fill="${C.mid}" stroke="${col}" stroke-width="1.6"/>`;
      s+=label(x+170, 52, L(t), {size:16, w:800, fill:col, max:30});
      L(b).split(/[،,]\s*/).forEach((it,i)=>{ s+=label(x+170, 96+i*34, '• '+it, {size:13, w:500, max:40}); }); });
    s+=`<circle cx="380" cy="130" r="20" fill="${C.navy}" stroke="${C.line}"/><text x="380" y="131" text-anchor="middle" dominant-baseline="middle" fill="${C.grey}" font-size="12" font-weight="700">VS</text>`;
  }
  return `<figure class="diagram" style="margin:0"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${A.esc(L(d.c||''))}">${defs}${s}</svg>${d.c?`<figcaption>${A.esc(L(d.c))}</figcaption>`:''}</figure>`;
};

/* Gauge (semi-circle) */
A.gauge = function(v, lab, col){ v=Math.max(0,Math.min(100,v)); const a=Math.PI*(1-v/100); const x=100+80*Math.cos(a), y=100-80*Math.sin(a);
  return `<svg viewBox="0 0 200 120" style="width:100%;max-width:240px"><path d="M20,100 A80,80 0 0 1 180,100" fill="none" stroke="${C.line}" stroke-width="14" stroke-linecap="round"/>
  <path d="M20,100 A80,80 0 0 1 ${x.toFixed(1)},${y.toFixed(1)}" fill="none" stroke="${col||C.cyan}" stroke-width="14" stroke-linecap="round"/>
  <text x="100" y="92" text-anchor="middle" font-size="34" font-weight="800" fill="#fff" font-family="Montserrat,Cairo,sans-serif">${Math.round(v)}</text>
  <text x="100" y="114" text-anchor="middle" font-size="11" fill="${C.grey}">${A.esc(lab||'')}</text></svg>`; };

/* Horizontal bar chart */
A.bars = function(rows){ return `<div class="stack">${rows.map(([l,v,max,col])=>`<div><div class="row" style="justify-content:space-between"><span>${A.esc(l)}</span><span class="muted">${v}${max?' / '+max:''}</span></div><div class="bar"><i style="width:${max?Math.round(100*v/max):v}%;${col?'background:'+col:''}"></i></div></div>`).join('')}</div>`; };

/* ---------------- Globe ---------------- */
function toXYZ(lon, lat){ const l=lon*Math.PI/180, p=lat*Math.PI/180; return [Math.cos(p)*Math.sin(l), Math.sin(p), Math.cos(p)*Math.cos(l)]; }
class Globe{
  constructor(canvas, opt){
    this.cv=canvas; this.ctx=canvas.getContext('2d'); this.opt=Object.assign({spin:.08, arcs:[], markers:[], shield:false, interactive:true, tilt:-18, lon:-45}, opt||{});
    this.rotLon=this.opt.lon; this.rotLat=this.opt.tilt; this.target=null; this.t0=performance.now(); this.hover=null;
    this.land=DATA.world.land.map(([lo,la])=>toXYZ(lo,la)); this.arcs=[];
    this.resize(); this._rs=()=>this.resize(); window.addEventListener('resize', this._rs);
    if(this.opt.interactive) this.bind();
    this.running=true; const loop=t=>{ if(!this.running) return; this.frame(t); this.raf=requestAnimationFrame(loop); }; this.raf=requestAnimationFrame(loop);
    this.reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  destroy(){ this.running=false; cancelAnimationFrame(this.raf); window.removeEventListener('resize', this._rs); }
  resize(){ const r=this.cv.getBoundingClientRect(); const d=Math.min(window.devicePixelRatio||1, 2); this.W=Math.max(200,r.width); this.H=Math.max(200,r.height||r.width); this.cv.width=this.W*d; this.cv.height=this.H*d; this.ctx.setTransform(d,0,0,d,0,0); this.R=Math.min(this.W,this.H)*0.38; this.cx=this.W/2; this.cy=this.H/2; }
  rot(v){ const lo=this.rotLon*Math.PI/180, la=this.rotLat*Math.PI/180; let [x,y,z]=v;
    const x1=x*Math.cos(lo)-z*Math.sin(lo), z1=x*Math.sin(lo)+z*Math.cos(lo);
    const y2=y*Math.cos(la)-z1*Math.sin(la), z2=y*Math.sin(la)+z1*Math.cos(la); return [x1,y2,z2]; }
  proj(v){ const [x,y,z]=this.rot(v); return [this.cx+x*this.R, this.cy-y*this.R, z]; }
  lookAt(lon, lat){ this.target=[-lon, -lat*0.6]; }
  bind(){
    let drag=null; const cv=this.cv;
    cv.addEventListener('pointerdown', e=>{ drag=[e.clientX,e.clientY,this.rotLon,this.rotLat,false]; cv.setPointerCapture(e.pointerId); cv.style.cursor='grabbing'; });
    cv.addEventListener('pointermove', e=>{ const r=cv.getBoundingClientRect(); const mx=e.clientX-r.left, my=e.clientY-r.top;
      if(drag){ const dx=e.clientX-drag[0], dy=e.clientY-drag[1]; if(Math.abs(dx)+Math.abs(dy)>4) drag[4]=true; this.rotLon=drag[2]-dx*0.35; this.rotLat=Math.max(-70,Math.min(70,drag[3]+dy*0.35)); this.target=null; }
      this.hover=this.pick(mx,my); cv.style.cursor=drag?'grabbing':(this.hover?'pointer':'grab'); });
    cv.addEventListener('pointerup', e=>{ const moved=drag&&drag[4]; drag=null; cv.style.cursor='grab'; if(!moved){ const r=cv.getBoundingClientRect(); const c=this.pick(e.clientX-r.left, e.clientY-r.top); if(c && this.opt.onPick) this.opt.onPick(c); } });
    cv.addEventListener('pointerleave', ()=>{ this.hover=null; });
    cv.tabIndex=0; cv.addEventListener('keydown', e=>{ if(e.key==='ArrowLeft') this.rotLon+=8; if(e.key==='ArrowRight') this.rotLon-=8; if(e.key==='ArrowUp') this.rotLat=Math.min(70,this.rotLat+8); if(e.key==='ArrowDown') this.rotLat=Math.max(-70,this.rotLat-8); });
  }
  pick(mx,my){ if(!this.opt.countries) return null; let best=null, bd=18*18; for(const c of DATA.world.countries){ const [x,y,z]=this.proj(toXYZ(c.lon,c.lat)); if(z<0.05) continue; const d=(x-mx)**2+(y-my)**2; if(d<bd){bd=d;best=c;} } return best; }
  addArc(a, b, col, life){ this.arcs.push({a:toXYZ(a[0],a[1]), b:toXYZ(b[0],b[1]), col, born:performance.now(), life:life||3200}); if(this.arcs.length>90) this.arcs.shift(); }
  frame(t){
    const g=this.ctx, R=this.R; const dt=(t-(this.last||t))/1000; this.last=t;
    if(this.target){ this.rotLon+=(this.target[0]-this.rotLon)*0.06; this.rotLat+=(this.target[1]-this.rotLat)*0.06; if(Math.abs(this.target[0]-this.rotLon)<.2) this.target=null; }
    else if(!this.reduce) this.rotLon -= this.opt.spin*dt*60*0.25;
    g.clearRect(0,0,this.W,this.H);
    // halo
    const hg=g.createRadialGradient(this.cx,this.cy,R*0.9,this.cx,this.cy,R*1.35); hg.addColorStop(0,'rgba(22,119,255,.32)'); hg.addColorStop(1,'rgba(22,119,255,0)');
    g.fillStyle=hg; g.beginPath(); g.arc(this.cx,this.cy,R*1.35,0,7); g.fill();
    const bg=g.createRadialGradient(this.cx-R*.3,this.cy-R*.35,R*.1,this.cx,this.cy,R); bg.addColorStop(0,'#123761'); bg.addColorStop(1,'#071426');
    g.fillStyle=bg; g.beginPath(); g.arc(this.cx,this.cy,R,0,7); g.fill();
    g.strokeStyle='rgba(0,217,255,.55)'; g.lineWidth=1.2; g.stroke();
    // graticule
    g.lineWidth=.6; g.strokeStyle='rgba(38,80,138,.5)';
    for(let la=-60; la<=60; la+=30){ g.beginPath(); let first=true; for(let lo=-180; lo<=180; lo+=6){ const [x,y,z]=this.proj(toXYZ(lo,la)); if(z<0){first=true;continue;} if(first){g.moveTo(x,y);first=false;} else g.lineTo(x,y);} g.stroke(); }
    for(let lo=-180; lo<180; lo+=30){ g.beginPath(); let first=true; for(let la=-84; la<=84; la+=6){ const [x,y,z]=this.proj(toXYZ(lo,la)); if(z<0){first=true;continue;} if(first){g.moveTo(x,y);first=false;} else g.lineTo(x,y);} g.stroke(); }
    // land dots
    const s=Math.max(1.1, R/190);
    for(const v of this.land){ const [x,y,z]=this.proj(v); if(z<-0.05) continue; const a=z<0?0.12:0.25+0.75*z; g.fillStyle=`rgba(0,217,255,${a.toFixed(2)})`; g.fillRect(x-s/2,y-s/2,s,s); }
    // markers
    for(const m of (this.opt.markers||[])){ const [x,y,z]=this.proj(toXYZ(m.lon,m.lat)); if(z<0.02) continue; const pulse=1+0.4*Math.sin(t/300+m.lon);
      g.fillStyle=m.col||C.cyan; g.beginPath(); g.arc(x,y,(m.r||3)*pulse,0,7); g.fill(); if(m.sel){ g.strokeStyle='#fff'; g.lineWidth=1.5; g.beginPath(); g.arc(x,y,9+3*Math.sin(t/200),0,7); g.stroke(); } }
    // arcs
    const now=performance.now(); this.arcs=this.arcs.filter(a=>now-a.born<a.life);
    for(const a of this.arcs){ const p=(now-a.born)/a.life; const head=Math.min(1,p*1.6), tail=Math.max(0,p*1.6-0.55);
      const dot=a.a[0]*a.b[0]+a.a[1]*a.b[1]+a.a[2]*a.b[2]; const om=Math.acos(Math.max(-1,Math.min(1,dot))); if(om<1e-3) continue;
      g.beginPath(); let started=false;
      for(let i=0;i<=40;i++){ const u=tail+(head-tail)*i/40; const s1=Math.sin((1-u)*om)/Math.sin(om), s2=Math.sin(u*om)/Math.sin(om); const h=1+0.25*om*Math.sin(Math.PI*u);
        const v=[(a.a[0]*s1+a.b[0]*s2)*h,(a.a[1]*s1+a.b[1]*s2)*h,(a.a[2]*s1+a.b[2]*s2)*h]; const [x,y,z]=this.proj(v); if(z<-0.1){started=false;continue;} if(!started){g.moveTo(x,y);started=true;} else g.lineTo(x,y); }
      g.strokeStyle=a.col; g.globalAlpha=Math.min(1,(1-p)*2); g.lineWidth=1.8; g.stroke(); g.globalAlpha=1;
      if(head<1){ const u=head; const s1=Math.sin((1-u)*om)/Math.sin(om), s2=Math.sin(u*om)/Math.sin(om); const h=1+0.25*om*Math.sin(Math.PI*u); const [x,y,z]=this.proj([(a.a[0]*s1+a.b[0]*s2)*h,(a.a[1]*s1+a.b[1]*s2)*h,(a.a[2]*s1+a.b[2]*s2)*h]); if(z>-0.1){ g.fillStyle='#fff'; g.beginPath(); g.arc(x,y,2.4,0,7); g.fill(); } }
    }
    // shield ring
    if(this.opt.shield){ const k=(t/1000)%6; g.strokeStyle='rgba(0,217,255,.35)'; g.lineWidth=1; for(let i=0;i<3;i++){ const rr=R*(1.08+0.06*i)+Math.sin(t/900+i)*2; g.setLineDash([6+i*4, 10]); g.lineDashOffset=-t/60*(i%2?1:-1); g.beginPath(); g.arc(this.cx,this.cy,rr,0,7); g.stroke(); } g.setLineDash([]);
      const sw=(k/6)*Math.PI*2; g.strokeStyle='rgba(128,87,255,.7)'; g.lineWidth=2.2; g.beginPath(); g.arc(this.cx,this.cy,R*1.26,sw,sw+0.9); g.stroke(); }
    // hover label
    if(this.hover){ const [x,y]=this.proj(toXYZ(this.hover.lon,this.hover.lat)); g.fillStyle='rgba(7,20,38,.9)'; const txt=A.lang==='ar'?this.hover.ar:this.hover.n; g.font='600 13px Cairo, Inter, sans-serif'; const w=g.measureText(txt).width+16; g.fillRect(x+10,y-26,w,24); g.strokeStyle=C.cyan; g.strokeRect(x+10,y-26,w,24); g.fillStyle='#fff'; g.fillText(txt,x+18,y-9); }
    if(this.opt.onFrame) this.opt.onFrame(t);
  }
}
A.Globe = Globe;

/* simple line chart on canvas */
A.lineChart = function(cv, series, opt){ const g=cv.getContext('2d'); const d=Math.min(devicePixelRatio||1,2); const r=cv.getBoundingClientRect(); cv.width=r.width*d; cv.height=r.height*d; g.setTransform(d,0,0,d,0,0);
  const W=r.width, H=r.height; g.clearRect(0,0,W,H); const all=series.flatMap(s=>s.v); const mx=Math.max(1,...all)*(opt&&opt.headroom||1.15);
  g.strokeStyle='rgba(38,80,138,.5)'; g.lineWidth=1; for(let i=1;i<4;i++){ g.beginPath(); g.moveTo(0,H*i/4); g.lineTo(W,H*i/4); g.stroke(); }
  for(const s of series){ g.beginPath(); s.v.forEach((v,i)=>{ const x=i/(s.v.length-1)*W, y=H-v/mx*H; i?g.lineTo(x,y):g.moveTo(x,y); }); g.strokeStyle=s.c; g.lineWidth=2; g.stroke();
    if(s.fill){ g.lineTo(W,H); g.lineTo(0,H); g.closePath(); const gr=g.createLinearGradient(0,0,0,H); gr.addColorStop(0,s.c+'55'); gr.addColorStop(1,s.c+'00'); g.fillStyle=gr; g.fill(); } }
  if(opt&&opt.points) for(const p of opt.points){ const x=p.i/(series[0].v.length-1)*W, y=H-p.v/mx*H; g.fillStyle=p.c; g.beginPath(); g.arc(x,y,5,0,7); g.fill(); }
  if(opt&&opt.threshold!=null){ const y=H-opt.threshold/mx*H; g.setLineDash([6,6]); g.strokeStyle=C.warn; g.beginPath(); g.moveTo(0,y); g.lineTo(W,y); g.stroke(); g.setLineDash([]); }
};
})();
