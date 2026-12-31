/* node --test tests/i18n.test.cjs   every text the beta writes exists in all four languages */
'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const D=require('../dict-beta.js'),I=require('../shared/i18n.js'),ROOT=path.join(__dirname,'..'),HAN=/\p{Script=Han}/u;
const slots=s=>(s.match(/\{\w+[*~=-]?\}/g)||[]).sort().join();
test('dictionary: four columns, no gaps, same slots',()=>{const seen=new Set();for(const r of D.rows){assert.equal(r.length,4,r[0]);assert.ok(!seen.has(r[0]),'twice: '+r[0]);seen.add(r[0]);for(const v of r.slice(1)){assert.ok(v,'empty: '+r[0]);assert.equal(slots(v),slots(r[0]),r[0])}for(const v of [r[1],r[3]])assert.ok(!HAN.test(v),'Chinese left in: '+v)}});
test('page',()=>{const h=fs.readFileSync(path.join(ROOT,'index.html'),'utf8').replace(/<meta[^>]*>/g,''),bad=[];for(const m of h.matchAll(/(?:aria-label|title|placeholder|alt)="([^"]*)"/g))if(!I.known(m[1]))bad.push(m[1]);for(const t of h.replace(/<[^>]*>/g,'\u0001').split('\u0001')){const s=t.trim();if(HAN.test(s)&&!I.known(s)&&s!=='金幣節拍器')bad.push(s)}assert.deepEqual(bad,[])});
test('scripts',()=>{const bad=[];for(const f of ['app.js','install.js','feedback.js'])for(const m of fs.readFileSync(path.join(ROOT,f),'utf8').replace(/\/\*[\s\S]*?\*\/|(?<=^|[;\s])\/\/.*$/gm,'').matchAll(/'([^'\n]*)'|`([^`]*)`|"([^"\n]*)"/g)){let s=(m[1]??m[2]??m[3]).trim();if(!HAN.test(s))continue;
    const parts=/<\w/.test(s)?s.replace(/<[^>]*>/g,'\u0001').split('\u0001'):[s];for(const p of parts){const x=p.replace(/\$\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}/g,'7').trim();if(HAN.test(x)&&!I.known(x)&&!D.rows.some(r=>r[0].includes(x)))bad.push(f+': '+x)}}assert.deepEqual(bad,[])});
