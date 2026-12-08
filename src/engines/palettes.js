export const palettes = {
  'Sweetie 16': ['#1a1c2c','#5d275d','#b13e53','#ef7d57','#ffcd75','#a7f070','#38b764','#257179','#29366f','#3b5dc9','#41a6f6','#73eff7','#f4f4f4','#94b0c2','#566c86','#333c57'],
  'PICO-8': ['#000000','#1d2b53','#7e2553','#008751','#ab5236','#5f574f','#c2c3c7','#fff1e8','#ff004d','#ffa300','#ffec27','#00e436','#29adff','#83769c','#ff77a8','#ffccaa'],
  'Game Boy': ['#0f380f','#306230','#8bac0f','#9bbc0f'],
  'CGA': ['#000000','#555555','#aaaaaa','#ffffff','#0000aa','#5555ff','#00aa00','#55ff55','#aa0000','#ff5555','#aa00aa','#ff55ff','#aa5500','#ffff55','#00aaaa','#55ffff']
};
export const hexToRgb = hex => [1,3,5].map(i => parseInt(hex.slice(i,i+2),16));
export function nearestIndex(hex, palette) { const rgb=hexToRgb(hex); let best=0, score=Infinity; palette.forEach((c,i)=>{const p=hexToRgb(c);const d=rgb.reduce((s,v,k)=>s+(v-p[k])**2,0);if(d<score){score=d;best=i;}});return best; }