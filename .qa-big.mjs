import {chromium} from 'playwright';
const b=await chromium.launch({channel:'chrome',headless:true});const p=await b.newPage({viewport:{width:1440,height:1000}});p.on('pageerror',e=>console.log('ERROR',e.message));
await p.goto('http://127.0.0.1:5173/about');await p.locator('.about-character[data-status=ready]').waitFor();await p.waitForTimeout(1200);await p.screenshot({path:'.qa-big-hero.png'});console.log('desktop',await p.locator('.about-guide').boundingBox());
await p.waitForTimeout(4300);await p.screenshot({path:'.qa-big-rest.png'});
await p.setViewportSize({width:390,height:844});await p.getByRole('button',{name:'Say hello',exact:false}).click();await p.waitForTimeout(800);await p.screenshot({path:'.qa-big-mobile.png'});console.log('mobile',await p.locator('.about-guide').boundingBox());
await p.evaluate(()=>window.scrollTo({top:document.querySelector('#about-chapter-1').getBoundingClientRect().top+scrollY-100,behavior:'instant'}));await p.waitForTimeout(1800);console.log('story',await p.locator('.about-guide').boundingBox());await b.close();
