<script setup>
import {ref,onMounted,onBeforeUnmount,watch} from 'vue';
import {useStudioStore} from '../stores/studio.js';
import {bresenhamLine,floodFill} from '../engines/pixelTools.js';
const store=useStudioStore(),canvas=ref(null);let drawing=false,last=null,ctx=null;
function render(){if(!canvas.value)return;ctx=canvas.value.getContext('2d',{alpha:false});const {width:w,height:h,frame,palette}=store;canvas.value.width=w;canvas.value.height=h;const img=ctx.createImageData(w,h);for(let i=0;i<frame.length;i++){const c=palette[frame[i]]||'#10121a';img.data.set([parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16),255],i*4);}ctx.putImageData(img,0,0);}
function point(e){const r=canvas.value.getBoundingClientRect();return [Math.floor((e.clientX-r.left)/r.width*store.width),Math.floor((e.clientY-r.top)/r.height*store.height)];}
function apply(x,y){if(store.tool==='fill'){store.snapshot();floodFill(store.frame,store.width,store.height,x,y,store.activeColor);render();return;}store.paint(x,y,store.tool==='eraser'?0:store.activeColor);}
function down(e){e.preventDefault();canvas.value.setPointerCapture(e.pointerId);drawing=true;last=point(e);store.snapshot();apply(...last);render();}
function move(e){if(!drawing)return;const p=point(e);if(last){for(const [x,y] of bresenhamLine(...last,...p))apply(x,y);}last=p;render();}
function up(){drawing=false;last=null;store.persist();}
watch(()=>[store.frames,store.activeFrame,store.palette,store.width,store.height],render,{deep:true});onMounted(render);onBeforeUnmount(up);
</script>
<template><div class="canvas-stage"><div class="checker"><canvas ref="canvas" :style="{imageRendering:'pixelated'}" @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up" /></div></div></template>