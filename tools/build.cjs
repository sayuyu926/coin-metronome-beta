/* Writes sw.js: the list of every file of the site with a fingerprint, so that phones fetch only what changed.
   Run after any change:   node tools/build.cjs      (--check: only say whether sw.js is up to date) */
'use strict';
const fs=require('fs'),path=require('path'),{createHash}=require('crypto');const ROOT=path.join(__dirname,'..');
const walk=d=>fs.readdirSync(path.join(ROOT,d),{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const SITE=['index.html','manifest.webmanifest','config.js','dict-beta.js','app.js','install.js','feedback.js','beta.css',...walk('icons').filter(f=>!/screen-/.test(f)),...walk('shared').filter(f=>!/\.txt$/.test(f))].sort();
const list=SITE.map(f=>[f,createHash('sha256').update(fs.readFileSync(path.join(ROOT,f))).digest('hex').slice(0,16)]);
const text=fs.readFileSync(path.join(__dirname,'sw.template.js'),'utf8').replace('/*FILES*/',list.map(([f,h])=>JSON.stringify(f)+':'+JSON.stringify(h)).join(',\n'));
const at=path.join(ROOT,'sw.js');
if(process.argv.includes('--check')){if(!fs.existsSync(at)||fs.readFileSync(at,'utf8')!==text){console.error('sw.js is out of date: node tools/build.cjs');process.exit(1)}}
else{fs.writeFileSync(at,text);console.log(list.length+' files,',Math.round(SITE.reduce((s,f)=>s+fs.statSync(path.join(ROOT,f)).size,0)/1024)+' KB')}
module.exports={SITE};
