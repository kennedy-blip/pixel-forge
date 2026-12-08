const u16=(out,n)=>out.push(n&255,(n>>>8)&255);
function lzwEncode(pixels,minCodeSize=8){
  const clear=1<<minCodeSize,end=clear+1;
  let next=end+1,codeSize=minCodeSize+1;
  let dictionary=new Map();
  const bytes=[];let buffer=0,bits=0;
  const write=code=>{buffer|=code<<bits;bits+=codeSize;while(bits>=8){bytes.push(buffer&255);buffer>>>=8;bits-=8;}};
  const reset=()=>{dictionary=new Map();next=end+1;codeSize=minCodeSize+1;};
  write(clear);
  if(!pixels.length){write(end);if(bits)bytes.push(buffer&255);return bytes;}
  let prefix=String(pixels[0]);
  for(let i=1;i<pixels.length;i++){
    const symbol=pixels[i],key=prefix+','+symbol;
    if(dictionary.has(key)){prefix=String(dictionary.get(key));continue;}
    write(Number(prefix));
    if(next<4096){
      dictionary.set(key,next++);
      if(next===(1<<codeSize)&&codeSize<12)codeSize++;
    }else{write(clear);reset();}
    prefix=String(symbol);
  }
  write(Number(prefix));write(end);if(bits)bytes.push(buffer&255);
  return bytes;
}
export function encodeGif(frames,width,height,palette,delay=12){
  const out=[71,73,70,56,57,97];u16(out,width);u16(out,height);out.push(0xf7,0,0);
  for(let i=0;i<256;i++){const c=palette[i%palette.length]||'#000000';out.push(parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16));}
  out.push(0x21,0xff,11,...Array.from('NETSCAPE2.0',c=>c.charCodeAt(0)),3,1,0,0,0);
  for(const frame of frames){
    out.push(0x21,0xf9,4,0,delay&255,(delay>>>8)&255,0,0,0x2c);u16(out,0);u16(out,0);u16(out,width);u16(out,height);out.push(0);
    out.push(8);const compressed=lzwEncode(frame,8);
    for(let i=0;i<compressed.length;i+=255){const block=compressed.slice(i,i+255);out.push(block.length,...block);}
    out.push(0);
  }
  out.push(0x3b);return new Blob([new Uint8Array(out)],{type:'image/gif'});
}