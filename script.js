/* ============================================================
   LOVE WEBSITE — script.js  v4  (image slot edition)
   No canvas rose heart — image dropped in by user instead
   ============================================================ */

// ── STARS ────────────────────────────────────────────────────
function createStars(id, n) {
  const el = document.getElementById(id);
  for (let i = 0; i < n; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const sz = Math.random() * 2.5 + 0.5;
    s.style.cssText = `
      left:${Math.random()*100}%; top:${Math.random()*100}%;
      width:${sz}px; height:${sz}px;
      --d:${(Math.random()*3+1.5).toFixed(1)}s;
      --del:${(Math.random()*4).toFixed(1)}s;`;
    el.appendChild(s);
  }
}
createStars('stars',  130);
createStars('stars2', 110);

// ── FALLING PETALS (Screen 1) ─────────────────────────────────
(function() {
  const c = document.getElementById('petals');
  for (let i = 0; i < 28; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    p.style.cssText = `
      left:${Math.random()*100}%;
      width:${Math.random()*10+7}px; height:${Math.random()*12+9}px;
      animation-duration:${(Math.random()*5+5).toFixed(1)}s;
      animation-delay:${(Math.random()*8).toFixed(1)}s;
      opacity:${(Math.random()*.5+.4).toFixed(2)};
      transform:rotate(${Math.random()*360}deg);`;
    c.appendChild(p);
  }
})();

// ── PROGRESS BAR ─────────────────────────────────────────────
const DURATION = 5000;
const fill = document.getElementById('progressFill');
fill.style.transition = `width ${DURATION}ms linear`;
requestAnimationFrame(() => { fill.style.width = '100%'; });
setTimeout(goScreen2, DURATION);

function goScreen2() {
  document.getElementById('screen1').classList.remove('active');
  const s2 = document.getElementById('screen2');
  s2.style.display = 'flex';
  requestAnimationFrame(() => s2.classList.add('active'));
  setTimeout(startFloatingRoses, 300);
}

// ── FRESH FLOATING ROSES ──────────────────────────────────────
function startFloatingRoses() {
  const container = document.getElementById('floatingHearts');
  const SIZE = 52;

  // Pre-render 6 rose variants onto offscreen canvases
  const canvases = Array.from({length:6}, (_,v) => {
    const oc  = document.createElement('canvas');
    oc.width  = SIZE; oc.height = SIZE;
    drawFreshRose(oc.getContext('2d'), SIZE/2, SIZE/2+2, SIZE*0.37, v);
    return oc;
  });

  for (let i = 0; i < 22; i++) {
    const wrap = document.createElement('div');
    wrap.className = 'fh';
    wrap.style.cssText = `
      left:${Math.random()*96}%;
      width:${SIZE}px; height:${SIZE}px;
      --d2:${(Math.random()*5+5).toFixed(1)}s;
      --del2:${(Math.random()*9).toFixed(1)}s;`;

    const img = document.createElement('img');
    img.src = canvases[Math.floor(Math.random()*6)].toDataURL();
    img.style.cssText = `width:${SIZE}px;height:${SIZE}px;`;
    wrap.appendChild(img);
    container.appendChild(wrap);
  }
}

function drawFreshRose(ctx, cx, cy, r, variant) {
  ctx.clearRect(0,0,ctx.canvas.width,ctx.canvas.height);
  ctx.save();
  ctx.translate(cx, cy);

  // Stem
  const sg = ctx.createLinearGradient(0,r*.28,0,r*.88);
  sg.addColorStop(0,'#3a7a20'); sg.addColorStop(1,'#1f4810');
  ctx.strokeStyle=sg; ctx.lineWidth=r*.13; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(0,r*.26); ctx.lineTo(0,r*.86); ctx.stroke();

  // Leaves
  [-1,1].forEach(side=>{
    ctx.save();
    ctx.translate(0, r*.54);
    ctx.rotate(side*1.0);
    const lg=ctx.createLinearGradient(-r*.3,0,r*.3,0);
    lg.addColorStop(0,'#2d7318'); lg.addColorStop(1,'#5db832');
    ctx.beginPath();
    ctx.ellipse(r*.28*side, 0, r*.32, r*.13, 0,0,Math.PI*2);
    ctx.fillStyle=lg;
    ctx.shadowBlur=2; ctx.shadowColor='rgba(0,80,0,.3)';
    ctx.fill();
    // vein
    ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(r*.52*side,0);
    ctx.strokeStyle='rgba(255,255,255,.18)'; ctx.lineWidth=.6; ctx.stroke();
    ctx.restore();
  });

  // Sepal
  ctx.beginPath();
  for(let k=0;k<5;k++){
    const a=(k/5)*Math.PI*2-Math.PI/2;
    k===0 ? ctx.moveTo(Math.cos(a)*r*.22, Math.sin(a)*r*.20+r*.08)
          : ctx.lineTo(Math.cos(a)*r*.22, Math.sin(a)*r*.20+r*.08);
  }
  ctx.closePath(); ctx.fillStyle='#3a8520'; ctx.shadowBlur=0; ctx.fill();

  // Petals
  const rot0=(variant/6)*Math.PI*.5;
  // Outer 5
  for(let k=0;k<5;k++){
    const a=(k/5)*Math.PI*2+rot0;
    ctx.save();
    ctx.translate(Math.cos(a)*r*.38, Math.sin(a)*r*.38-r*.18);
    ctx.rotate(a);
    const g=ctx.createRadialGradient(0,-r*.08,0,0,-r*.08,r*.52);
    g.addColorStop(0,'#ff4060'); g.addColorStop(.6,'#cc0020'); g.addColorStop(1,'#7b0010');
    ctx.beginPath(); ctx.ellipse(0,-r*.22,r*.28,r*.44,0,0,Math.PI*2);
    ctx.fillStyle=g; ctx.shadowBlur=3; ctx.shadowColor='rgba(0,0,0,.3)'; ctx.fill();
    ctx.restore();
  }
  // Inner 5
  for(let k=0;k<5;k++){
    const a=(k/5)*Math.PI*2+rot0+Math.PI/5;
    ctx.save();
    ctx.translate(Math.cos(a)*r*.22, Math.sin(a)*r*.22-r*.10);
    ctx.rotate(a);
    const g2=ctx.createRadialGradient(0,-r*.06,0,0,-r*.06,r*.34);
    g2.addColorStop(0,'#ff6080'); g2.addColorStop(.7,'#dd0028'); g2.addColorStop(1,'#900015');
    ctx.beginPath(); ctx.ellipse(0,-r*.14,r*.18,r*.30,0,0,Math.PI*2);
    ctx.fillStyle=g2; ctx.shadowBlur=2; ctx.shadowColor='rgba(0,0,0,.25)'; ctx.fill();
    ctx.restore();
  }

  // Bud
  const bg=ctx.createRadialGradient(0,-r*.06,0,0,-r*.06,r*.14);
  bg.addColorStop(0,'#ffe8e0'); bg.addColorStop(.5,'#ff5070'); bg.addColorStop(1,'#990020');
  ctx.beginPath(); ctx.arc(0,-r*.06,r*.13,0,Math.PI*2);
  ctx.fillStyle=bg; ctx.shadowBlur=3; ctx.shadowColor='rgba(200,0,30,.4)'; ctx.fill();

  // Sheen
  ctx.beginPath(); ctx.arc(-r*.03,-r*.12,r*.055,0,Math.PI*2);
  ctx.fillStyle='rgba(255,255,255,.30)'; ctx.shadowBlur=0; ctx.fill();

  ctx.restore();
}
