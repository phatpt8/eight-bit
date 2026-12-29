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
    '....................','....DD.......DD.....','....DSD.....DSD.....','....DSSDDDDDSSD.....',
    '....DDSSSSSSSSD.....','....DDKSSSSSKSD.....','....DDSSSSSSSSD.....','....DDSSLLLLSSD.....',
    '....DDSSLLLLSSD.....','....DDSSSMMSSDD.....','....DDDDDDDDDD......','.....SSSSSSSS.......',
    '....SSSSLLLLSSS.....','....SSSSLLLLSSS.DD..','....SSSSSSSSSSSDD...', '.....SSSSSSSSSS.....',
    '.....SSSS..SSSS.....','.....DDDD..DDDD.....','....DDDDD..DDDDD....','....................',
  ],
};
const PALETTES = {
  dog:{ S:'#d69a63',D:'#8a5d49',L:'#f8d9ae',K:'#283b3c',M:'#b86668' },
  cat:{ S:'#d4aa91',D:'#9a7668',L:'#f8dfc7',K:'#283b3c',M:'#ba777c',P:'#e9a1a5' },
  chicken:{ W:'#fff4df',L:'#d9ddd1',K:'#283b3c',O:'#e9a956',R:'#d97567' },
  owl:{ S:'#ba8f71',D:'#795e58',L:'#f4d8af',K:'#283b3c',O:'#e4ae59' },
  rabbit:{ S:'#eae0d2',D:'#afa598',L:'#fff9e9',K:'#283b3c',M:'#b96d76',P:'#dea6a6' },
  mouse:{ S:'#bcb4b1',D:'#858080',L:'#f5e6d9',K:'#283b3c',M:'#ae7580',P:'#e6adb2' },
  horse:{ S:'#ba835b',D:'#715447',L:'#eed0a6',K:'#283b3c',M:'#a96a68' },
};
export default function PetArt({ type, className = '', sleeping = false, mood = 'happy' }) {
  const rows = SPRITES[type] ?? SPRITES.dog; const palette = PALETTES[type] ?? PALETTES.dog;
  const eyeRow = rows.findIndex((row, y) => y < 9 && [...row].filter((pixel) => pixel === 'K').length >= 2);
  const eyeXs = eyeRow >= 0 ? [...rows[eyeRow]].map((pixel, x) => pixel === 'K' ? x : -1).filter((x) => x >= 0) : [];
  return <svg className={className} viewBox="0 0 20 20" shapeRendering="crispEdges" aria-hidden="true">{rows.flatMap((row,y)=>[...row].map((pixel,x)=>palette[pixel] ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={sleeping && pixel === 'K' && (y === eyeRow || (type === 'owl' && y === eyeRow + 1)) ? (type === 'owl' ? palette.L : palette.S ?? palette.W) : palette[pixel]} /> : null))}{sleeping && eyeXs.length >= 2 && <><rect x={eyeXs[0]-0.5} y={eyeRow+0.5} width="2" height="0.5" fill={palette.K} /><rect x={eyeXs[eyeXs.length-1]-0.5} y={eyeRow+0.5} width="2" height="0.5" fill={palette.K} /></>}{['sad','sick','hungry','thirsty','dirty','bored'].includes(mood) && !sleeping && <g fill={palette.K}><rect x={eyeXs[0]-0.5} y={eyeRow-0.5} width="2" height="0.5" /><rect x={eyeXs[eyeXs.length-1]-0.5} y={eyeRow-0.5} width="2" height="0.5" /></g>}</svg>;
}
