import {bresenhamLine,strokePathDDA} from './pixelTools.js';
export const goldenVectors=[{from:[0,0],to:[7,3],expected:[[0,0],[1,0],[2,1],[3,1],[4,2],[5,2],[6,3],[7,3]]}];
export function verifyPixelVectors(){return goldenVectors.every(v=>JSON.stringify(bresenhamLine(...v.from,...v.to))===JSON.stringify(v.expected))&&strokePathDDA([0,0],[7,3]).length===8;}