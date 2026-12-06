// Static smoke check: verify local HTML/CSS references and parse local scripts.
const {readFileSync,existsSync}=require('node:fs');
const {resolve,dirname}=require('node:path');
const {execFileSync}=require('node:child_process');
const root=resolve(__dirname,'..');
const html=readFileSync(resolve(root,'index.html'),'utf8');
const seen=new Set();
function verify(ref,base=root){
  if(!ref||/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(ref))return;
  const clean=decodeURIComponent(ref.split(/[?#]/)[0]);
  if(!clean)return;
  const path=clean.startsWith('/')?resolve(root,'.'+clean):resolve(base,clean);
  if(!existsSync(path))throw Error('Missing local asset: '+ref);
  if(seen.has(path))return;
  seen.add(path);
  if(path.endsWith('.js'))execFileSync(process.execPath,['--check',path],{stdio:'inherit'});
  if(path.endsWith('.css')){
    const css=readFileSync(path,'utf8');
    for(const m of css.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/gi))verify(m[2],dirname(path));
  }
}
for(const m of html.matchAll(/\b(?:src|href)\s*=\s*(['"])(.*?)\1/gi))verify(m[2]);
for(const name of ["portfolio.js","analytics.js","contact.js"]){
  if(!html.includes('src="'+name+'"'))throw Error('Missing script tag: '+name);
  verify(name);
}
console.log('Validated '+seen.size+' local references and script syntax. External URLs are not contacted.');
