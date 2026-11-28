import fs from 'node:fs/promises';
import {chromium} from 'playwright';
import {loadApp} from '../tests/load-app.mjs';
import {instruction,submitInstruction} from '../tests/notes-actions.mjs';
const out='dist/play-store'; await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROME_BINARY});
try{
 const xml=await fs.readFile('res/drawable/ic_launcher.xml','utf8');
 const paths=[...xml.matchAll(/<path\s+([^>]+)\/>/g)].map(([,attrs])=>'<path '+attrs.replaceAll('android:pathData','d').replaceAll('android:fillColor','fill').replaceAll('android:strokeColor','stroke').replaceAll('android:strokeWidth','stroke-width').replaceAll('android:strokeLineCap','stroke-linecap').replaceAll('#00000000','none')+'/>').join('');
 const svg='<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">'+paths+'</svg>';
 const artwork=await browser.newPage({viewport:{width:512,height:512}});
 await artwork.setContent('<style>body{margin:0;background:#202020}svg{width:512px;height:512px}</style>'+svg);
 await artwork.screenshot({path:out+'/icon-512.png'});
 await artwork.setViewportSize({width:1024,height:500});
 await artwork.setContent('<style>body{margin:0;background:#171514;color:#f1e8e2;font-family:Arial}main{height:500px;display:flex;align-items:center;gap:60px;padding:0 70px;box-sizing:border-box}svg{width:220px;height:220px;flex-shrink:0}h1{font-size:60px;letter-spacing:-2px;margin:0 0 22px}p{font-size:25px;line-height:1.5;color:#c7b6ab;margin:0}.tag{color:#dfaa9e;font-size:17px;letter-spacing:3px;margin-bottom:18px}</style><main>'+svg+'<section><p class="tag">TOOLS FOR INDUSTRIAL NDT</p><h1>RT Handbook</h1><p>Plan exposures.<br>Capture notes. Organize jobs.</p></section></main>');
 await artwork.screenshot({path:out+'/feature-1024x500.png'});
 const page=await browser.newPage({viewport:{width:432,height:768},deviceScaleFactor:2.5});
 const html=await loadApp();await page.route('https://shottime.local/**',r=>r.fulfill({body:html,contentType:'text/html'}));await page.goto('https://shottime.local/');
 await page.locator('#edit-source').click();await page.locator('#activity').fill('26');await page.locator('button[form="activity-form"]').click();
 await page.waitForTimeout(3500);await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:out+'/01-shot-times.png'});
 await page.locator('#app-menu-button').click();await page.locator('#nav-custom').click();await page.locator('#custom-film').selectOption('dr3543pe');await page.locator('#custom-steel').fill('0.474');await page.locator('#custom-sfd').fill('4.625');await page.locator('#custom-form button[type="submit"]').click();await page.evaluate(()=>document.querySelector('#custom-result').scrollIntoView({block:'center'}));await page.screenshot({path:out+'/02-custom-dr.png'});
 await page.locator('#app-menu-button').click();await page.locator('#nav-notes').click();await page.getByRole('button',{name:'Create job',exact:true}).click();await page.getByLabel('Client name',{exact:true}).fill('Example inspection');await page.getByLabel('LSD',{exact:true}).fill('Demo site');await page.getByRole('button',{name:'Save job',exact:true}).click();await page.getByRole('button',{name:'Add daily list',exact:true}).click();await page.getByRole('button',{name:'Create daily list',exact:true}).click();
 await (await instruction(page)).fill('CN-101 has three 4 inch STD welds welded by AB');await submitInstruction(page);await page.evaluate(()=>document.querySelector('[data-pipe-card]').scrollIntoView({block:'start'}));await page.screenshot({path:out+'/03-job-notes.png'});
 await page.evaluate(()=>closeTopSheet());await page.screenshot({path:out+'/04-daily-lists.png'});
 console.log('Store assets rendered from actual app UI with fictional demo records.');
}finally{await browser.close();}
