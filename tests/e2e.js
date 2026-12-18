const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch();
 const errs=[];
 const mk=async(scheme,w=1200,h=900)=>{const ctx=await b.newContext({viewport:{width:w,height:h},colorScheme:scheme});const pg=await ctx.newPage();
  pg.on('pageerror',e=>errs.push('PAGEERR '+e.message));pg.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE '+m.text())});
  await pg.addInitScript(()=>{const st=window.setTimeout;window.setTimeout=(f,t,...r)=>st(f,t>=1000?4:t,...r);});
  await pg.goto('file://'+require('path').resolve(__dirname,'..','index.html'));return pg;};
 // play loop helper
 const play=async(pg,max=900,shots)=>{
  let n=0,sawBreak=0,sawReact=0,sawCombo=0;
  for(;n<max;n++){
   if(await pg.locator('.ov:not(.cover) [data-a=rematch],.ov:not(.cover) [data-a=continue]').count())break;
   if(await pg.locator('[data-a=next]').count()){sawBreak++;if(shots&&sawBreak===1)await pg.screenshot({path:shots+'_break.png'});await pg.click('[data-a=next]');continue;}
   if(await pg.locator('[data-a=cover]').count()){await pg.click('[data-a=cover]');continue;}
   const rx=pg.locator('.card.rx:not(:disabled)');
   if(await rx.count()&&Math.random()<.7){sawReact++;if(shots&&sawReact===1)await pg.screenshot({path:shots+'_react.png'});await rx.first().click();continue;}
   if(await pg.locator('[data-a=take]').count()){await pg.click('[data-a=take]');continue;}
   const sig=pg.locator('[data-a=sig]:not(:disabled)');
   if(await sig.count()){await sig.click();continue;}
   const cards=pg.locator('.hand .card:not(:disabled):not(.rx)');
   const c=await cards.count();
   if(c&&await pg.locator('[data-a=rest]').count()){ if(shots&&n===6)await pg.screenshot({path:shots+'_mid.png'}); await cards.nth(Math.floor(Math.random()*c)).click();continue;}
   if(await pg.locator('[data-a=rest]').count()){await pg.click('[data-a=rest]');continue;}
   if(await pg.locator('[data-a=endcombo]').count()){ sawCombo++; const cc=await cards.count(); if(cc&&Math.random()<.6) await cards.nth(Math.floor(Math.random()*cc)).click(); else await pg.click('[data-a=endcombo]'); continue;}
   await pg.waitForTimeout(15);
  }
  return {n,sawBreak,sawReact,sawCombo};
 };
 // menu + pick screenshots
 let pg=await mk('light');
 await pg.screenshot({path:'s_menu.png'});
 await pg.click('[data-a="mode:cpu"]');await pg.click('[data-a="pick:0:rafe"]');
 await pg.screenshot({path:'s_pick.png'});
 await pg.click('[data-a=go]');
 console.log('cpu match',await play(pg,1200,'s_cpu'));
 await pg.screenshot({path:'s_result.png'});
 console.log('result text:',(await pg.locator('.ov .box').innerText()).replace(/\n+/g,' | ').slice(0,200));
 // rematch then quit
 await pg.click('[data-a=rematch]');await pg.waitForTimeout(100);console.log('rematch ok',await pg.locator('.board').count());
 await pg.click('[data-a=menu]');
 // dark theme + mobile
 const pd=await mk('dark',390,844);
 await pd.click('[data-a="mode:cpu"]');await pd.click('[data-a="pick:0:mika"]');await pd.click('[data-a="pick:1:bruno"]');await pd.click('[data-a=go]');
 for(let i=0;i<6;i++){const cards=pd.locator('.hand .card:not(:disabled):not(.rx)');if(await cards.count()){await cards.first().click();}await pd.waitForTimeout(80);}
 await pd.screenshot({path:'s_mobile_dark.png',fullPage:true});
 const sw=await pd.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);console.log('mobile scrollWidth vs viewport',sw);
 // pvp
 const pp=await mk('light');
 await pp.click('[data-a="mode:pvp"]');await pp.click('[data-a="pick:0:cass"]');await pp.click('[data-a="pick:1:mika"]');await pp.click('[data-a=go]');
 console.log('pvp cover first:',await pp.locator('.cover').count());
 console.log('pvp match',await play(pp,1500));
 // tournament with one human (cass) + 3 cpu
 const pt=await mk('light');
 await pt.click('[data-a="mode:tour"]');await pt.click('[data-a="tgl:rafe"]');await pt.click('[data-a="tgl:cass"]');
 await pt.click('[data-a=go]');await pt.screenshot({path:'s_tour.png'});
 for(let k=0;k<3;k++){
  await pt.click('[data-a=tour-play]');
  if(await pt.locator('.board').count()){ await play(pt,1500); await pt.click('[data-a=continue]'); }
 }
 console.log('tour champion:',(await pt.locator('.match.next').innerText()).replace(/\n+/g,' | '));
 await pt.screenshot({path:'s_tour_done.png'});
 console.log('ERRORS',errs.length?errs:'none');
 await b.close();
})().catch(e=>{console.error('FAIL',e);process.exit(1)});
