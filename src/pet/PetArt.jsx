import React from 'react';

// Original pixel sprites, drawn on the same small grid for crisp scaling.
const SPRITES = {
  dog: [
    '....................','....DDD......DDD....','...DDDDDDDDDDDDD....','...DDSSSSSSSSDDD....',
    '..DDDSSSSSSSSDDD....','..DDSSKSSSSKSSDD....','...DSSSSLLSSSSD.....','....SSSSKKSSSS......',
    '....SSSLMMLSSS......','.....SSLLLLSS.......','.....SSSSSSSS.......','....SSSSSSSSSS......',
    '...SSSSLLLLSSSS.....','...SSSSLLLLSSSS..D..','...SSSSLLLLSSSS.DD..','....SSSSSSSSSSDDD...',
    '....SSSS..SSSS......','....DDDD..DDDD......','...DDDDD..DDDDD.....','....................',
  ],
  cat: [
    '....................','...DD........DD.....','...DPD......DPD.....','...DPPDDDDDDPPD.....',
    '..DDSSSSSSSSSSDD....','..DSSSSSSSSSSSSD....','..DSSKSSSSSSKSSD....','..DSSSSSPPSSSSSD....',
    '..DSSSSSKKSSSSSD....','...DSSSLMMLSSSD.....','....DDSSSSSSDD......','....SSSSSSSSSS......',
    '...SSSSLLLLSSSS.....','...SSSSLLLLSSSS.DD..','...SSSSLLLLSSSS.DD..','....SSSSSSSSSS.DD...',
    '....SSSS..SSSSDD....','....DDDD..DDDD......','...DDDDD..DDDDD.....','....................',
  ],
  chicken: [
    '....................','.......RR.RR........','......RRRRRR........','.......RRRR.........',
    '.....WWWWWWWW.......','....WWWWWWWWWW......','...WWKWWWWWWKWW.....','...WWWWOOOOOWWW.....',
    '...WWWWOOOOOWWW.....','....WWWWRRWWWW......','....WWWWRRWWWW......','...WWWWWWWWWWWW.....',
    '..WWLWWWWWWWWLWW....','..WWLLWWWWWWLLWW....','...WWWWWWWWWWWW.....','....WWWWWWWWWW......',
    '......OO..OO........','.....OOOO.OOOO......','....................','....................',
  ],
  owl: [
    '....................','...DD........DD.....','...DSDDDDDDDDSD.....','...DSSSSSSSSSSD.....',
    '..DSSLLLSSLLLSSD....','..DSLLKLLLKLLLSD....','..DSLLKLLLKLLLSD....','..DSSLLLSSLLLSSD....',
    '..DSSSSSOOSSSSSD....','...DSSSSOOSSSSD.....','...DSSSSSSSSSSD.....','..DDSSLLLLLLSSDD....',
    '..DDSSLSLSLSSSDD....','..DDSSLLLLLLSSDD....','...DSSLSLSLSSSD.....','....DDSSSSSSDD......',
    '.....OOO..OOO.......','....OOOO..OOOO......','....................','....................',
  ],
  rabbit: [
    '....DD....DD........','...DSSD..DSSD.......','...DSPD..DPSD.......','...DSPD..DPSD.......',
    '...DSSD..DSSD.......','....DDDDDDDD........','...DDSSSSSSDD.......','..DDSSSSSSSSDD......',
    '..DSSKSSSSKSSD......','..DSSSSPPSSSSD......','...DSSSKKSSSD.......','....DSSMMSSD........',
    '....SSSSSSSS........','...SSSLLLLSSS.......','...SSSLLLLSSS.......','...SSSSSSSSSS..LL...',
    '....SSSSSSSS..LLLL..','...DDDD..DDDD..LL...','..DDDDD..DDDDD......','....................',
  ],
  mouse: [
    '....................','..DDDD......DDDD....','.DDPPDD....DDPPDD...','.DPPPPDDDDDDPPPPD...',
    '..DDPPSSSSSSPPDD....','...DSSSSSSSSSSD.....','..DSSKSSSSSSKSSD....','..DSSSSSSSSSSSSD....',
    '...DSSSPPSSSSD......','....DSSMMSSSD.......','.....DSSSSSD........','....SSSSSSSSS.......',
    '...SSSSLLLLSSS......','...SSSSLLLLSSS..PP..','...SSSSSSSSSSS.PP...', '....SSSSSSSSSSPP....',
    '....SSS....SSS......','...DDDD....DDDD.....','....................','....................',
  ],
  horse: [
    '....................','...DDD........DDD...','...DSDD......DDSD...', '...DSSD..DD..DSSD...',
    '...DSSDDDDDDDDSSD...', '..DDSSSSDSDSSSSDD...', '..DSSKSSDLDSKSSSD...', '..DSSSSSDLDSSSSSD...',
    '..DSSSSSDLDSSSSSD...', '...DSSSSLLLSSSSD....', '...DSSLLLLLLLSSD....', '....DLLKLLLKLLD.....',
    '....DLLLMMMLLLD.....', '.....DDLLLLLDD......', '....DDSSSSSSDD......', '...DDDSSLLSSDDD.....',
    '...DDSSSLLSSSDD.....', '....DSSS..SSSD......', '....DDDD..DDDD......', '....................',
  ],
  dolphin: [
    '....................','......DD............','......DSD...........', '.....DSSD...........',
    'DD...DSSDDDDD.......','DSD.DSSSSSSSSDDD....', 'DSSDSSSSSSSSSSSSDD..', '.DDSSSSSSSSSKSSSSSD.',
    '..DSSSSSSSSSSSSSSSSD','..DSSSSSSSSSSSSSSSSD', '.DDSSSSSSSSLLLLLLDD.', 'DSSDSSSSSLLLLLDDD...',
    'DSD.DSSSDDSSSD......','DD...DDD..DSSSD.....','..........DDDDD.....','....................',
    '....................','....................','....................','....................',
  ],
};
const PALETTES = {
  dog:{ S:'#d69a63',D:'#8a5d49',L:'#f8d9ae',K:'#283b3c',M:'#b86668' },
  cat:{ S:'#d4aa91',D:'#9a7668',L:'#f8dfc7',K:'#283b3c',M:'#ba777c',P:'#e9a1a5' },
  chicken:{ W:'#fff4df',L:'#d9ddd1',K:'#283b3c',O:'#e9a956',R:'#d97567' },
  owl:{ S:'#ba8f71',D:'#795e58',L:'#f4d8af',K:'#283b3c',O:'#e4ae59' },
  rabbit:{ S:'#eae0d2',D:'#afa598',L:'#fff9e9',K:'#283b3c',M:'#b96d76',P:'#dea6a6' },
  mouse:{ S:'#bcb4b1',D:'#858080',L:'#f5e6d9',K:'#283b3c',M:'#ae7580',P:'#e6adb2' },
  horse:{ S:'#c58b60',D:'#66463a',L:'#f3d9b2',K:'#283b3c',M:'#af7770' },
  dolphin:{ S:'#78b9c9',D:'#43879b',L:'#d7efea',K:'#203f4b' },
};
// Animal-specific markings distinguish youngsters and older friends on the pixel grid.
const STAGE_DETAILS = {
  dog:{ young:[[4,3,2,2,'#bf805b'],[12,3,2,2,'#bf805b'],[7,12,2,1,'#fff0d2']], old:[[4,4,3,1,'#dfd5bf'],[11,4,3,1,'#dfd5bf'],[7,9,4,1,'#f3e8d5']] },
  cat:{ young:[[4,4,2,1,'#f3c9b0'],[12,4,2,1,'#f3c9b0'],[6,11,2,1,'#b98974']], old:[[4,5,3,1,'#e6ded2'],[11,5,3,1,'#e6ded2'],[3,8,2,1,'#fff2dc'],[13,8,2,1,'#fff2dc']] },
  chicken:{ young:[[7,2,2,1,'#f6d574'],[9,3,2,1,'#f6d574'],[5,12,2,2,'#f1d586']], old:[[5,4,2,1,'#e6e4d8'],[12,4,2,1,'#e6e4d8'],[4,12,2,1,'#c7c9bd'],[13,12,2,1,'#c7c9bd']] },
  owl:{ young:[[4,3,2,1,'#f4dbb8'],[12,3,2,1,'#f4dbb8'],[8,12,3,2,'#fff0d2']], old:[[3,3,3,1,'#e3dbcd'],[11,3,3,1,'#e3dbcd'],[5,13,2,1,'#dfd8c6'],[11,13,2,1,'#dfd8c6']] },
  rabbit:{ young:[[4,2,1,2,'#f5c5c6'],[8,2,1,2,'#f5c5c6'],[6,12,2,1,'#fff5e8']], old:[[4,6,3,1,'#deddd3'],[9,6,3,1,'#deddd3'],[4,10,2,1,'#fff9ef'],[11,10,2,1,'#fff9ef']] },
  mouse:{ young:[[3,3,2,1,'#f5c3c4'],[13,3,2,1,'#f5c3c4'],[7,12,2,1,'#fff0e4']], old:[[4,5,3,1,'#e5e1dc'],[11,5,3,1,'#e5e1dc'],[3,9,2,1,'#f4f0e4'],[13,9,2,1,'#f4f0e4']] },
  horse:{ young:[[8,4,2,1,'#efd2ad'],[4,10,2,1,'#f7d8b7'],[12,10,2,1,'#f7d8b7']], old:[[4,5,3,1,'#d7cabe'],[12,5,3,1,'#d7cabe'],[5,11,2,1,'#f3ead9'],[12,11,2,1,'#f3ead9']] },
  dolphin:{ young:[[8,6,2,1,'#bce3e4'],[10,7,1,1,'#bce3e4'],[6,9,2,1,'#a9d8dd']], old:[[7,6,3,1,'#c6dedb'],[10,6,2,1,'#c6dedb'],[14,10,3,1,'#ebf3e9']] },
};
function stagePalette(base, type, stage) {
  if (stage === 'grown') return base;
  if (stage === 'young' && type === 'chicken') return { ...base, W:'#f9e69c', L:'#ecd27f', R:'#e9bf69' };
  const mix = (hex, target, amount) => '#' + [1,3,5].map((at, index) => Math.round(parseInt(hex.slice(at, at+2), 16) * (1-amount) + target[index] * amount).toString(16).padStart(2, '0')).join('');
  const result = { ...base };
  for (const key of ['S','D','W']) if (base[key]) result[key] = mix(base[key], stage === 'young' ? [255,238,216] : [190,190,183], stage === 'young' ? .16 : .35);
  return result;
}
export default function PetArt({ type, className = '', sleeping = false, mood = 'happy', stage = 'grown' }) {
  const rows = SPRITES[type] ?? SPRITES.dog; const palette = stagePalette(PALETTES[type] ?? PALETTES.dog, type, stage);
  const eyeRow = rows.findIndex((row, y) => y < 10 && [...row].filter((pixel) => pixel === 'K').length >= (type === 'dolphin' ? 1 : 2));
  const eyeXs = eyeRow >= 0 ? [...rows[eyeRow]].map((pixel, x) => pixel === 'K' ? x : -1).filter((x) => x >= 0) : [];
  return <svg className={className} viewBox="0 0 20 20" shapeRendering="crispEdges" aria-hidden="true">{rows.flatMap((row,y)=>[...row].map((pixel,x)=>palette[pixel] ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={sleeping && pixel === 'K' && (y === eyeRow || (type === 'owl' && y === eyeRow + 1)) ? (type === 'owl' ? palette.L : palette.S ?? palette.W) : palette[pixel]} /> : null))}{(STAGE_DETAILS[type]?.[stage] ?? []).map(([x,y,width,height,fill], index) => <rect key={`stage-${index}`} x={x} y={y} width={width} height={height} fill={fill} />)}{sleeping && eyeXs.length >= 1 && <><rect x={eyeXs[0]-0.5} y={eyeRow+0.5} width="2" height="0.5" fill={palette.K} />{eyeXs.length > 1 && <rect x={eyeXs[eyeXs.length-1]-0.5} y={eyeRow+0.5} width="2" height="0.5" fill={palette.K} />}</>}{['sad','sick','hungry','thirsty','dirty','bored'].includes(mood) && !sleeping && <g fill={palette.K}><rect x={eyeXs[0]-0.5} y={eyeRow-0.5} width="2" height="0.5" />{eyeXs.length > 1 && <rect x={eyeXs[eyeXs.length-1]-0.5} y={eyeRow-0.5} width="2" height="0.5" />}</g>}</svg>;
}
