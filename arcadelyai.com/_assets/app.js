'use strict';
// Each route lists the emitter, intended turns and receiver in row-major order.
const boards = [
  ['Sunset Valley',[40,43,13,16,36,39],[2,3],[21,48],[5,25,32,54]],
  ['Frozen Lake',[10,12,42,45,15,19],[0,2,3],[37,53],[3,24,31,56]],
  ['Ember City',[30,32,12,17,47,45,25,29],[0,2,4,5],[41,54],[4,21,34,58]],
  ['Lunar Peak',[40,44,14,11,31,38,18,19],[0,1,3,5],[26,56],[3,22,47,52]],
  ['Jade Forest',[20,23,43,41,11,16,46,48,28,29],[0,1,3,4,6],[24,57],[2,17,35,52]],
  ['Neon District',[10,14,44,42,22,27,47,48,18,19],[0,1,2,4,6,7],[31,55,36],[5,33,46,53]]
];
const step = (a,b) => Math.sign(b-a)*(Math.abs(a-b)>=10?10:1);
function setup([name,path,flips,extra,blocks]){
  const mirrors=path.slice(1,-1).map((cell,i)=>{
    const slash=step(path[i],cell)*step(cell,path[i+2])<0;
    return {cell,slash:flips.includes(i)?!slash:slash};
  });
  extra.forEach((cell,i)=>mirrors.push({cell,slash:i%2===0}));
  return {name,source:path[0],target:path.at(-1),mirrors,blocks,limit:flips.length};
}
function trace(board){
  let cell=board.source,dir=1;
  const points=[cell],seen=new Set();
  while(!seen.has(cell+':'+dir)){
    seen.add(cell+':'+dir);
    const next=cell+dir;
    if(next<0||next>=60||Math.abs(next%10-cell%10)>1)return {points,dir};
    cell=next;
    if(board.blocks.includes(cell))return {points,dir};
    points.push(cell);
    if(cell===board.target)return {points,won:true};
    const m=board.mirrors.find(m=>m.cell===cell);
    if(m)dir=(m.slash?-1:1)*10/dir;
  }
  return {points};
}

const $=q=>document.querySelector(q);
const all=q=>[...document.querySelectorAll(q)];
const number=n=>String(n).padStart(2,'0');
const cleared=new Set();
try{
  for(const n of JSON.parse(localStorage.getItem('arcadeLyWins')||'[]')){
    if(Number.isInteger(n)&&boards[n])cleared.add(n);
  }
}catch{}
function progress(){
  $('#progress').textContent=cleared.size+' / 6';
  all('[data-level]').forEach((el,i)=>el.querySelector('b').textContent=cleared.has(i)?'✓':'›');
}
progress();
const links=boards.map(([name],i)=>['Level '+number(i+1)+' · '+name,'play.html?level='+(i+1)]);
links.push(['Mirror Shift','index.html'],['How to play','index.html#guide'],['Strategy guide','index.html#strategy'],['About Arcade Ly','about.html'],['Privacy','privacy.html']);
function search(){
  const output=$('#links');
  output.replaceChildren();
  for(const [name,url] of links){
    if(!name.toLowerCase().includes($('input').value.trim().toLowerCase()))continue;
    const a=document.createElement('a');
    a.textContent=name;a.href='./'+url;output.append(a);
  }
  if(!output.children.length)output.textContent='No matches. Try “Valley” or “guide”.';
}
$('#search').onclick=()=>{search();$('dialog').showModal()};
$('#close').onclick=()=>$('dialog').close();
$('input').oninput=search;

function draw(board,ray,blackout){
  const ctx=$('canvas').getContext('2d');
  ctx.setTransform(1.5,0,0,1.5,0,0);
  ctx.clearRect(0,0,1000,600);
  function rect(x,y,w,h,color){
    ctx.fillStyle=color;ctx.fillRect(x,y,w,h);
  }
  function line(points,color,width,glow=0){
    ctx.beginPath();
    points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.shadowColor=color;ctx.shadowBlur=glow;
    ctx.stroke();ctx.shadowBlur=0;
  }
  const pos=n=>[n%10*100+50,Math.floor(n/10)*100+50];
  function tile(n,paint){
    ctx.save();ctx.translate(...pos(n));paint();ctx.restore();
  }
  rect(0,0,1000,600,blackout?'#070821c9':'#080a2045');
  for(let i=1;i<10;i++)rect(i*100-1,0,2,600,'#d7e5ff29');
  for(let i=1;i<6;i++)rect(0,i*100-1,1000,2,'#d7e5ff29');
  for(let x=100;x<1000;x+=100)for(let y=100;y<600;y+=100)rect(x-2,y-2,4,4,'#ffffff88');
  for(const n of board.blocks)tile(n,()=>{
    rect(-35,-33,70,72,'#090d22');rect(-32,-32,64,61,'#444966');
    rect(-32,-32,64,5,'#9297aa');rect(-26,-23,52,47,'#242945');
    rect(-22,-19,44,39,'#343955');
    for(let i=-1;i<=1;i+=2)for(let j=-1;j<=1;j+=2)rect(i*28-2,j*24-2,4,4,'#a7a9bd');
  });
  let path=ray.points.map(pos);
  if(ray.dir){
    const [x,y]=path.at(-1);
    const dist=board.blocks.includes(ray.points.at(-1)+ray.dir)?65:50;
    path.push([x+ray.dir%10*dist,y+Math.trunc(ray.dir/10)*dist]);
  }
  if(blackout){
    const end=ray.points.findIndex(n=>board.mirrors.some(m=>m.cell===n));
    if(end>=0)path=path.slice(0,end+1);
  }
  ctx.lineJoin='round';
  line(path,'#ff003b',16,38);line(path,'#ff3455',10,16);line(path,'#fff6eb',4);
  tile(board.source,()=>{
    rect(-34,-31,45,62,'#110e27');rect(-29,-26,35,52,'#a90c2c');
    rect(-25,-22,27,44,'#ff3644');rect(-25,-22,27,5,'#ff9b90');
    rect(4,-18,17,36,'#240f22');rect(8,-14,10,28,'#ff4855');
    rect(17,-9,7,18,'#fff');
    line([[-17,-10],[-7,0],[-17,10]],'white',5);
  });
  for(const m of board.mirrors)tile(m.cell,()=>{
    ctx.rotate((m.slash?-1:1)*Math.PI/4);
    rect(-44,-14,88,30,'#06172c');
    ctx.shadowColor='#36edff';ctx.shadowBlur=19;
    rect(-40,-10,80,20,'#31dffe');ctx.shadowBlur=0;
    rect(-39,-8,78,6,'#efffff');rect(-39,5,78,5,'#1382b6');
    for(const x of [-47,37]){
      rect(x,-16,11,32,'#112342');rect(x+2,-13,7,25,'#79bbdc');rect(x+2,-12,7,7,'white');
    }
  });
  tile(board.target,()=>{
    ctx.rotate(Math.PI/4);rect(-28,-28,56,56,'#40183c');
    line([[-26,-26],[26,-26],[26,26],[-26,26],[-26,-26]],'#ffbc11',6,22);
    rect(-16,-16,32,32,'#ffda32');rect(-9,-9,18,18,'#fffac9');
  });
}

function start(){
  const selected=Number(new URLSearchParams(location.search).get('level'))-1;
  let index=boards[selected]?selected:0,mode=0,board,history=[],audio,sound=false;
  const panel=$('.console'),result=$('#result');
  function beep(freq){
    if(!sound||!window.AudioContext)return;
    audio??=new AudioContext();
    const osc=audio.createOscillator(),gain=audio.createGain();
    osc.frequency.value=freq;gain.gain.value=.05;
    gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.14);
    osc.connect(gain);gain.connect(audio.destination);osc.start();osc.stop(audio.currentTime+.15);
  }
  $('#sound').onclick=()=>{
    sound=!sound;$('#sound').classList.toggle('on',sound);
    $('#sound').setAttribute('aria-pressed',sound);
    $('#sound span').textContent=sound?'Sound on':'Sound off';beep(540);
  };
  function render(){
    const ray=trace(board);
    const lost=!ray.won&&mode===1&&history.length>=board.limit;
    draw(board,ray,mode===2&&!ray.won);
    $('#moves').textContent='Moves '+history.length+(mode===1?' / '+board.limit:'');
    $('#undo').disabled=!history.length;
    all('#mirrors button').forEach((el,i)=>{
      const m=board.mirrors[i];
      el.setAttribute('aria-label','Rotate mirror at row '+(1+Math.floor(m.cell/10))+', column '+(m.cell%10+1)+(m.slash?', rising':', falling'));
      el.disabled=!!(ray.won||lost);
    });
    result.hidden=!(ray.won||lost);
    if(result.hidden)return;
    if(ray.won){
      cleared.add(index);progress();
      try{localStorage.setItem('arcadeLyWins',JSON.stringify([...cleared]))}catch{}
      beep(920);
    }
    $('#result h2').textContent=lost?'Out of moves':'Level cleared!';
    $('#result p').textContent=board.name+' · '+history.length+' moves';
    $('#next').textContent=lost?'Try again':index===5?'Return to level 01':'Next level →';
    $('#next').onclick=()=>{load(lost?index:(index+1)%6);$('#mirrors button').focus({preventScroll:true})};
    $('#next').focus({preventScroll:true});
  }
  function load(n){
    index=n;board=setup(boards[n]);history=[];
    $('.scene').style.backgroundImage='url("./_assets/world'+n+'.svg")';
    $('#level').textContent='Level '+number(n+1);
    $('#hint').textContent=['Tap a mirror to rotate it. Guide the red beam to the gold diamond.','Light the diamond in '+board.limit+' moves or fewer. Undo restores one move.','Only the first beam is visible. Rotate mirrors to reach the diamond.'][mode];
    for(const [key,value] of [['mode',mode],['diff',Math.floor(n/2)],['level',n]]){
      all('[data-'+key+']').forEach((el,i)=>el.setAttribute('aria-pressed',i===value));
    }
    $('#mirrors').replaceChildren();
    board.mirrors.forEach(m=>{
      const b=document.createElement('button');
      b.style.left=m.cell%10*10+'%';b.style.top=Math.floor(m.cell/10)*100/6+'%';
      b.onclick=()=>{history.push(m);m.slash=!m.slash;beep(380);render()};
      $('#mirrors').append(b);
    });
    render();
  }
  function reveal(){if(!document.fullscreenElement&&!panel.classList.contains('full'))$('#game').scrollIntoView({block:'start'})}
  all('[data-level]').forEach((el,i)=>el.onclick=()=>{load(i);reveal()});
  all('[data-diff]').forEach((el,i)=>el.onclick=()=>{if(Math.floor(index/2)!==i)load(i*2)});
  all('[data-mode]').forEach((el,i)=>el.onclick=()=>{if(mode!==i){mode=i;load(index)}});
  $('#random').onclick=()=>load((index+1+Math.floor(Math.random()*5))%6);
  $('#undo').onclick=()=>{
    const m=history.pop();
    if(m){m.slash=!m.slash;render()}
  };
  $('#reset').onclick=()=>load(index);
  $('#expand').onclick=async()=>{
    if(panel.classList.contains('full'))return panel.classList.remove('full');
    if(document.fullscreenElement)return document.exitFullscreen();
    try{await panel.requestFullscreen()}catch{panel.classList.add('full')}
  };
  document.addEventListener('keydown',e=>{if(e.key==='Escape')panel.classList.remove('full')});
  load(index);
}
if($('canvas'))start();
