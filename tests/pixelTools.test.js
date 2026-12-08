import test from 'node:test';
import assert from 'node:assert/strict';
import {bresenhamLine,bayerMatrix,floodFill,wangBitmask} from '../src/engines/pixelTools.js';
import {floydSteinberg} from '../src/engines/ditherQuantMirror.js';
test('Bresenham covers all pixels in the golden vector',()=>assert.deepEqual(bresenhamLine(0,0,7,3),[[0,0],[1,0],[2,1],[3,1],[4,2],[5,2],[6,3],[7,3]]));
test('Bayer 4x4 is canonical',()=>assert.deepEqual(bayerMatrix(4),[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]]));
test('Flood fill replaces the full four-connected component',()=>{const a=new Uint8Array([1,1,0,1]);assert.equal(floodFill(a,2,2,0,0,2),3);assert.deepEqual([...a],[2,2,0,2]);});
test('Wang bitmask returns zero for isolated cell',()=>assert.equal(wangBitmask([[0,0,0],[0,1,0],[0,0,0]],1,1),0));
test('Floyd Steinberg quantizes a 2-pixel grayscale ramp',()=>assert.deepEqual([...floydSteinberg([0,255],2,1)],[0,255]));