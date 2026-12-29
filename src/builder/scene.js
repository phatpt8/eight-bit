export const WIDTH = 320;
export const HEIGHT = 180;
export const LANDSCAPES = [
  { id: 'wheat', label: 'Wheat field', icon: '🌾' },
  { id: 'beach', label: 'Beach waves', icon: '🌊' },
  { id: 'mountain', label: 'Mountains', icon: '⛰️' },
  { id: 'city', label: 'City lights', icon: '🏙️' },
];
export const CHARACTERS = [
  { id: 'girl', label: 'Girl', emoji: '👧' }, { id: 'boy', label: 'Boy', emoji: '👦' },
  { id: 'elder-woman', label: 'Elderly woman', emoji: '👵' }, { id: 'elder-man', label: 'Elderly man', emoji: '👴' },
  { id: 'dog', label: 'Dog', emoji: '🐕' }, { id: 'cat', label: 'Cat', emoji: '🐈' }, { id: 'sheep', label: 'Sheep', emoji: '🐑' },
];
const person = [
  '....HHHH....', '...HHHHHH...', '..HHSSSSHH..', '..HSSSSSSH..', '..HSSESESH..',
  '..HSSMSSSH..', '...SSSSSS...', '....SSSS....', '...OOOOOO...', '..OOOOOOOO..',
  '.SSOOOOOOSS.', '.SSOOOOOOSS.', '...OOOOOO...', '...PP..PP...', '...PP..PP...', '..DDD..DDD..',
];
const dog = ['............', '..EE.....EE.', '..EEE...EEE.', '...DDDDDDD..', '..DDWDDWDDD.', '..DDDKKDDDD.', '...DDMMMDD..', '....DDDDD...', '..DDDDDDDD..', '.DDDDDDDDD..', '.DD.DD.DD...', '....KK.KK...'];
const cat = ['............', '..CC.....CC.', '..CCC...CCC.', '..CCCCCCCCC.', '..CCWCCCWCC.', '..CCCCKCCCC.', '...CCMMMCC..', '....CCCCC...', '...CCCCCCC..', '..CCCCCCCC..', '.CC.CC.CC...', '....KK.KK...'];
const sheep = ['............', '....WWWWW...', '..WWWWWWWWW.', '.WWWWWWWWWW.', '.WWWWFFWWWW.', '.WWWFEFWWWW.', '..WWFFMWWWW.', '..WWWWWWWWW.', '...WWWWWWW..', '....FF.FF...', '....KK.KK...', '............'];
const PALETTES = {
  girl: { H:'#57364a', S:'#f2c5a5', E:'#252c38', M:'#c46f74', O:'#d95c73', P:'#344b73', D:'#302e49' },
  boy: { H:'#51372f', S:'#e9bb96', E:'#252c38', M:'#b76e67', O:'#3b89a0', P:'#3b5679', D:'#303449' },
  'elder-woman': { H:'#d9d4c9', S:'#edc4a4', E:'#3d4349', M:'#b06f76', O:'#8b75a5', P:'#555c7a', D:'#323649' },
  'elder-man': { H:'#ded8cd', S:'#d8a887', E:'#333c43', M:'#955f59', O:'#688a73', P:'#665e69', D:'#343946' },
  dog: { E:'#8c573f', D:'#c88b55', W:'#fff4d8', K:'#49362f', M:'#efc0a3' },
  cat: { C:'#b49a86', W:'#f9f0cf', K:'#493b39', M:'#e99ca5' },
  sheep: { W:'#f4efd9', F:'#7c6d63', E:'#343641', M:'#e4a5a1', K:'#4e4b50' },
};
function rect(ctx, color, x,y,w,h) { ctx.fillStyle=color; ctx.fillRect(Math.round(x),Math.round(y),w,h); }
function polygon(ctx,color,points) {ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(...points[0]);points.slice(1).forEach(p=>ctx.lineTo(...p));ctx.closePath();ctx.fill();}
function cloud(ctx,x,y,color='#fff9df') { rect(ctx,color,x,y,40,6);rect(ctx,color,x+6,y-5,24,7);rect(ctx,color,x+12,y-8,12,5); }
function background(ctx, type, phase) {
  const wave = Math.sin(phase);
  if(type==='wheat') {
    rect(ctx,'#b7dfe2',0,0,320,180);rect(ctx,'#f8e6a3',242,18,22,22);cloud(ctx,34+wave*3,37);cloud(ctx,172-wave*2,24);
    polygon(ctx,'#90b8a0',[[0,108],[48,75],[101,103],[166,68],[237,99],[282,70],[320,91],[320,140],[0,140]]);
    rect(ctx,'#e7c56e',0,111,320,69);polygon(ctx,'#d7ad5b',[[0,143],[58,126],[115,143],[171,124],[232,140],[320,120],[320,180],[0,180]]);
    for(let i=0;i<86;i++){const x=(i*47)%320,y=118+(i*29)%62; const sway=Math.round(Math.sin(phase+i)*1.5);rect(ctx,'#a68148',x,y,1,7);rect(ctx,i%2?'#f7dd82':'#bd8a45',x+sway,y-2,3,4);}
  } else if(type==='beach') {
    rect(ctx,'#9bd8e2',0,0,320,180);rect(ctx,'#ffdea4',248,20,20,20);cloud(ctx,35+wave*3,32);cloud(ctx,178-wave*2,41);
    rect(ctx,'#61b6c1',0,91,320,42);rect(ctx,'#419da9',0,110,320,22);rect(ctx,'#f1d5a1',0,133,320,47);
    for(let i=0;i<13;i++){let x=(i*53+Math.round(wave*5))%320;rect(ctx,'#d4f1e4',x,104+(i%3)*10,20+(i%3)*8,2);}
    for(let i=0;i<24;i++) rect(ctx,'#d9b786',(i*79)%320,142+(i*17)%36,2,1);
  } else if(type==='mountain') {
    rect(ctx,'#b9dbe5',0,0,320,180);rect(ctx,'#ffe5a7',254,23,19,19);cloud(ctx,45+wave*2,28);
    polygon(ctx,'#8ba9b4',[[0,123],[64,48],[117,117],[166,39],[248,121],[283,64],[320,111],[320,180],[0,180]]);
    polygon(ctx,'#edf0e3',[[45,70],[64,48],[81,72],[70,68],[64,73],[57,66]]);polygon(ctx,'#edf0e3',[[145,64],[166,39],[187,69],[176,63],[169,70],[161,61],[154,67]]);
    polygon(ctx,'#5e8a7e',[[0,132],[55,105],[109,135],[165,108],[230,130],[279,101],[320,121],[320,180],[0,180]]);
    rect(ctx,'#a6c58e',0,140,320,40);for(let i=0;i<17;i++){let x=(i*43)%320,y=112+(i*17)%28;rect(ctx,'#416c61',x+5,y+9,3,10);polygon(ctx,'#477765',[[x,y+12],[x+7,y-4],[x+14,y+12]]);}
  } else {
    rect(ctx,'#9fb5cf',0,0,320,180);rect(ctx,'#f7d8a0',246,20,20,20);cloud(ctx,31+wave*2,30,'#d9dfe0');
    const colors=['#667c94','#8b8da2','#718e9b','#a59092','#61758b'];
    for(let i=0;i<11;i++){let x=i*31-4,h=42+(i*31)%49;rect(ctx,colors[i%5],x,140-h,27,h);rect(ctx,'#d5a1a0',x+3,136-h,21,3);for(let y=148-h;y<132;y+=10)for(let k=0;k<2;k++)rect(ctx,(i+k)%3?'#f6d990':'#c3d5d3',x+5+k*10,y,4,5);}
    rect(ctx,'#707a84',0,140,320,40);rect(ctx,'#e0cfa6',0,148,320,3);for(let i=0;i<8;i++)rect(ctx,'#e8dbc4',i*44,166,22,2);
  }
}
function sprite(ctx, item, phase, selected) {
  const isAnimal = ['dog','cat','sheep'].includes(item.type);
  const pixels = item.type==='dog'?dog:item.type==='cat'?cat:item.type==='sheep'?sheep:person;
  const pal=PALETTES[item.type]; const scale=2; const width=24; const h=pixels.length*scale;
  const x=Math.round(item.x-width/2), y=Math.round(item.y-h); const t=phase+item.seed;
  const bounce=Math.round(Math.sin(t * (isAnimal ? 2 : 1)) * (item.type === 'sheep' ? 0.4 : 0.8));
  rect(ctx,'#263d3d55',x-3,item.y-1,width+6,3);
  pixels.forEach((row,py)=>[...row].forEach((ch,px)=>{
    if (!pal[ch]) return;
    let dx=px*scale; let dy=py*scale+bounce;
    if (item.type === 'boy' && py >= 13 && Math.sin(t * 2) > 0) dy += px < 6 ? 1 : -1;
    if (item.type === 'girl' && py >= 9 && py <= 11 && px >= 9) dy -= Math.round((1 + Math.sin(t)) * 1.5);
    if (item.type === 'elder-woman' && py >= 9 && py <= 11 && px <= 2) dy -= Math.round((1 + Math.sin(t)));
    if (item.type === 'elder-man' && py >= 9 && py <= 11 && px >= 9) dy -= Math.round((1 + Math.sin(t)));
    if (item.type === 'sheep' && ch === 'W' && py <= 2) dy -= Math.sin(t) > 0.5 ? 1 : 0;
    rect(ctx,pal[ch],x+dx,y+dy,scale,scale);
  }));
  if (item.type === 'dog') rect(ctx,'#8c573f',x-2,y+14+Math.round(3*Math.sin(t*2)),3,3);
  if (item.type === 'cat') { rect(ctx,'#9b806f',x-3,y+17+Math.round(2*Math.sin(t)),3,7); rect(ctx,'#9b806f',x-5,y+15+Math.round(2*Math.sin(t)),3,3); }
  if (item.type === 'elder-man') { rect(ctx,'#8b664a',x+23,y+18+bounce,2,13); rect(ctx,'#8b664a',x+21,y+17+bounce,4,2); }
  if (selected) { ctx.strokeStyle='#fff9d6'; ctx.lineWidth=1; ctx.setLineDash([2,2]); ctx.strokeRect(x-4,y-4,width+8,h+7); ctx.setLineDash([]); }
}
export function renderScene(ctx, landscape, characters, phase, selectedId = null) {
  ctx.clearRect(0,0,WIDTH,HEIGHT);ctx.imageSmoothingEnabled=false;background(ctx,landscape,phase);
  [...characters].sort((a,b)=>a.y-b.y).forEach(item=>sprite(ctx,item,phase,item.id===selectedId));
}
