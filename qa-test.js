const fs=require('fs');const {JSDOM}=require('../sundown/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const errors=[];const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://abhiramunni.github.io/weavekit/',pretendToBeVisual:true,beforeParse(w){w.addEventListener('error',e=>errors.push(e.message))}});
const d=dom.window.document,$=id=>d.getElementById(id),fire=el=>el.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
ok($('sEnds').textContent==='110','ends 110 '+$('sEnds').textContent);
ok($('sWarp').textContent.includes('293'),'warp 293');
ok($('sWeft').textContent.includes('212'),'weft 212');
ok($('sSkeins').textContent==='4','skeins 4');
ok($('rReed').textContent.includes('11.0'),'reed 11');
ok($('rWarpLen').textContent.includes('2.67'),'warp len 2.67 '+$('rWarpLen').textContent);
ok($('rPicks').textContent.includes('660'),'picks 660');
ok($('rCost').textContent.includes('1,400'),'cost 1400');
ok($('stripeSummary').textContent.includes('62 ends'),'repeat 62 '+$('stripeSummary').textContent);
ok($('stripeSummary').textContent.includes('leaving 48'),'leftover 48');
ok(d.querySelectorAll('.stripeSeg').length===5,'5 segs 1 repeat');
ok($('rEpi').textContent.includes('10'),'sett 10');
ok(d.querySelectorAll('.guide').length===6,'6 guides');
ok(d.querySelectorAll('[data-check]').length===6,'6 checks');
ok(d.querySelectorAll('#presets button').length===6,'6 presets');
// placemats preset: 14x18x4 epi8: reed15.4 ends124(ceil123.2), woven19.8 warpLen=4*(19.8+12)+18=145.2in warp=124*145.2/36=500.13
d.querySelectorAll('#presets button')[2].click();
ok($('sEnds').textContent==='124','placemat ends '+$('sEnds').textContent);
ok($('sWarp').textContent.includes('500'),'placemat warp '+$('sWarp').textContent);
// back to scarf
d.querySelectorAll('#presets button')[0].click();ok($('sEnds').textContent==='110','scarf back');
// stripe add
$('stripeEnds').value=8;$('addStripe').click();ok($('stripeSummary').textContent.includes('70 ends'),'repeat 70');
$('clearStripes').click();ok(d.querySelectorAll('.stripeSeg').length===0,'cleared');
$('presetStripe').click();ok($('stripeSummary').textContent.includes('52 ends'),'sunset 52');
// diary
$('logPicks').value=330;$('addLog').click();ok($('progText').textContent.includes('50%'),'50% '+$('progText').textContent);
// costing default yarn1400 labour1500 cost2900 price3625
ok($('cPrice').textContent.includes('3,625'),'price '+$('cPrice').textContent);
// sett apply wpi 12 -> epi6 ends ceil(11*6)=66
$('wpi').value=12;fire($('wpi'));$('applySett').click();ok($('sEnds').textContent==='66','sett ends '+$('sEnds').textContent);
ok(errors.length===0,'no errors '+errors.join(';'));
console.log(pass+'/'+(pass+fail)+' passed');process.exit(fail?1:0);
