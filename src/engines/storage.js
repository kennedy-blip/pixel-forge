const KEY='pixel-forge-project-v1';
export function saveProject(project){try{localStorage.setItem(KEY,JSON.stringify(project));return true;}catch{return false;}}
export function loadProject(){try{const raw=localStorage.getItem(KEY);return raw?JSON.parse(raw):null;}catch{return null;}}
export function downloadBlob(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
