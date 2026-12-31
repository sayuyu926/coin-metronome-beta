/* Copies what Basic shares with the development version into shared/. Nothing in shared/ is edited by hand.
   node tools/sync.cjs <coin-metronome checkout> [commit]      then: node tools/build.cjs */
'use strict';
const {execFileSync}=require('child_process'),fs=require('fs'),path=require('path');
const [,,from,rev='HEAD']=process.argv;if(!from)throw Error('which checkout?');
const OUT=path.join(__dirname,'../shared'),git=(...a)=>execFileSync('git',['-C',from,...a],{maxBuffer:1<<28});
const sha=git('rev-parse',rev).toString().trim(),show=f=>git('show',sha+':'+f);
const CODE=['scene.js','scene-eggs.js','egg-album.js','egg-album.css','i18n.js','i18n-dict.js','theme-ui.js','theme-ui.css','view-modes.css','extras.css'],
  RAW=['cubic11.woff2','cubic11-OFL.txt',...git('ls-tree','-r','--name-only',sha,'assets/').toString().trim().split('\n')];
fs.rmSync(OUT,{recursive:true,force:true});
const put=(f,d)=>{const p=path.join(OUT,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,d)};
// both sites live on the same web address, so the beta keeps its settings, album and colours under names of its own
for(const f of CODE)put(f,show(f).toString().replaceAll('coin-metronome:','coin-metronome-beta:'));
for(const f of RAW)put(f,show(f));
const css=/<style>([\s\S]*?)<\/style>/.exec(show('index.html').toString());if(!css)throw Error('no style in index.html');put('base.css',css[1].trim()+'\n');
put('SOURCE.txt',`Copied by tools/sync.cjs from https://github.com/sayuyu926/coin-metronome commit ${sha}\nDo not edit here.\n`);
console.log('shared/ from',sha);
