// simple animated background per theme using canvas
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext?.('2d');
let W = canvas.width = innerWidth;
let H = canvas.height = innerHeight;

window.addEventListener('resize', () => { W = canvas.width = innerWidth; H = canvas.height = innerHeight; });

let theme = 'forest';
let tick = 0;
function drawForest() {
  ctx.clearRect(0,0,W,H);
  // simple parallax: moving translucent circles (like fireflies) + gradient
  const g = ctx.createLinearGradient(0,0,0,H);
  g.addColorStop(0, '#001a00'); g.addColorStop(1, '#003300');
  ctx.fillStyle = g; ctx.fillRect(0,0,W,H);
  for (let i=0;i<40;i++){
    const x = (i*73 + tick*0.2) % (W+200) - 100;
    const y = (Math.sin((i+tick*0.01)*1.2)*50 + H*0.3 + (i%7)*10);
    ctx.beginPath(); ctx.globalAlpha = 0.12; ctx.fillStyle = '#9ce5b9';
    ctx.arc(x,y,(i%5)+20,0,Math.PI*2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function drawCave(){
  ctx.clearRect(0,0,W,H);
  const g = ctx.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'#000a10'); g.addColorStop(1,'#001a2b');
  ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
  for(let i=0;i<30;i++){
    const x = (i*111 + Math.sin(tick*0.01+i)*80)%(W+200)-100;
    const y = H*0.4 + Math.cos(i*1.1+tick*0.02)*60;
    ctx.beginPath(); ctx.globalAlpha=0.08; ctx.fillStyle='#7fd8ff';
    ctx.arc(x,y,(i%4)+12,0,Math.PI*2); ctx.fill();
  }
  ctx.globalAlpha=1;
}
function drawCastle(){
  ctx.clearRect(0,0,W,H);
  const g = ctx.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'#0b0b1a'); g.addColorStop(1,'#150f2a');
  ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
  for(let i=0;i<100;i++){
    const x = (i*87 + tick*0.3)%(W+200)-100;
    const y = H*0.2 + (i%6)*20;
    ctx.beginPath(); ctx.globalAlpha=0.06; ctx.fillStyle='#d1c7ff';
    ctx.arc(x,y,(i%5)+6,0,Math.PI*2); ctx.fill();
  }
  ctx.globalAlpha=1;
}
function drawSpace(){
  ctx.clearRect(0,0,W,H);
  ctx.fillStyle='#000020'; ctx.fillRect(0,0,W,H);
  for(let i=0;i<200;i++){
    const x = (i*37 + tick*0.6)%(W+200)-100;
    const y = Math.abs(Math.sin(i*0.3+tick*0.01))*H;
    ctx.beginPath(); ctx.globalAlpha = 0.9*Math.random(); ctx.fillStyle = '#fff';
    ctx.arc(x, y, (i%3)+1,0,Math.PI*2); ctx.fill();
  }
}
function drawCity(){
  ctx.clearRect(0,0,W,H);
  const g = ctx.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'#00101a'); g.addColorStop(1,'#001a26');
  ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
  ctx.globalAlpha = 0.08;
  for(let i=0;i<80;i++){
    const x = (i*55 + tick*0.4)%(W+200)-100;
    const h = 40 + (i%6)*20;
    ctx.fillRect(x, H - h - (i%10)*10, 30, h);
  }
  ctx.globalAlpha=1;
}

function animate() {
  tick++;
  if (!ctx) return;
  if (theme === 'forest') drawForest();
  else if (theme === 'cave') drawCave();
  else if (theme === 'castle') drawCastle();
  else if (theme === 'space') drawSpace();
  else if (theme === 'city') drawCity();
  requestAnimationFrame(animate);
}
animate();

// helper to change theme
window.setTheme = function(t){
  theme = t || 'forest';
};
