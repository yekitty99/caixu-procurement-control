const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const output=path.join(__dirname,'.tmp/verification');
fs.mkdirSync(output,{recursive:true});
async function main(){
 const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHANNEL?{channel:process.env.PLAYWRIGHT_CHANNEL}:{})});
 const report={screens:[],checks:[],errors:[],network:[],overflow:[]};
 try{
  assert.equal(fs.readFileSync(path.join(__dirname,'index.html'),'utf8'),fs.readFileSync(path.join(__dirname,'design-demos/dir-1.html'),'utf8'),'Homepage must use approved direction A');
  assert.equal(fs.readFileSync(path.join(__dirname,'publish/index.html'),'utf8'),fs.readFileSync(path.join(__dirname,'index.html'),'utf8'),'Published homepage must match approved homepage');
  for(let i=1;i<=1;i++){
   const page=await browser.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:1});
   page.on('pageerror',e=>report.errors.push(e.message));
   page.on('request',req=>{if(/^https?:/.test(req.url()))report.network.push(req.url());});
   await page.goto(pathToFileURL(path.join(__dirname,'index.html')).href);
   assert.equal(await page.locator('body').getAttribute('class'),'workspace');
   assert.equal(await page.title(),'采序 · 日常采购工作台');
   await page.screenshot({path:path.join(output,'dir-'+i+'.png'),fullPage:true,animations:'disabled'});
   await page.screenshot({path:path.join(output,'dir-'+i+'-first.png'),animations:'disabled'});
   report.screens.push('dir-'+i+'.png');
   assert.equal(await page.locator('#order-rows tr').count(),4);
   await page.locator('#next-page').click();
   assert.equal(await page.locator('#order-rows tr').count(),2);
   await page.locator('#previous-page').click();
   await page.locator('#order-search').fill('精密轴承');
   assert.equal(await page.locator('#order-rows tr').count(),1);
   assert.match(await page.locator('#order-rows').innerText(),/PO-202611-028/);
   await page.locator('#order-search').fill('<img src=x onerror=alert(1)>');
   assert.match(await page.locator('#order-rows').innerText(),/没有符合条件/);
   assert.equal(await page.locator('#order-rows img').count(),0);
   await page.locator('#order-search').fill('');
   await page.locator('[data-status="待审批"]').click();
   assert.equal(await page.locator('#order-rows tr').count(),2);
   await page.locator('[data-status="全部"]').click();
   await page.locator('.row-detail').first().click();
   await page.locator('#detail-dialog').waitFor({state:'visible'});
   assert.match(await page.locator('#dialog-content').innerText(),/86,400/);
   await page.keyboard.press('Escape');
   await page.locator('#period-select').selectOption('quarter');
   assert.match(await page.locator('.metrics').innerText(),/342.86/);
   assert.match(await page.locator('.budget-card').innerText(),/68.6/);
   await page.locator('#period-select').selectOption('month');
   for(const view of ['suppliers','analytics','risks','orders','overview']){
    await page.locator('.nav-item[data-view="'+view+'"]').click();
    assert.equal(await page.locator('.nav-item.active').getAttribute('data-view'),view);
   }
   const downloadPromise=page.waitForEvent('download');
   await page.locator('#export-button').click();
   const download=await downloadPromise;
   const csv=fs.readFileSync(await download.path(),'utf8');
   assert.match(csv,/虚构演示数据/);
   assert.match(csv,/PO-202611-028/);
   assert.ok(csv.includes(String.fromCharCode(13,10)),'CSV must contain real line endings');
   assert.equal(csv.charCodeAt(0),65279,'CSV must start with UTF-8 BOM');
   await page.evaluate(()=>{document.getElementById('toast').hidden=true;});
   report.checks.push('Direction '+i+': search, empty result, safe text handling, filter, pagination, details, Escape, periods, navigation, CSV');
   for(const width of [1440,375]){
    await page.setViewportSize({width,height:width===375?812:1000});
    const overflow=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
    report.overflow.push({direction:i,width,...overflow});
    assert.ok(overflow.scroll<=width+1,'Unexpected horizontal page overflow: '+JSON.stringify(overflow));
    const legend=await page.locator('.chart-legend').boundingBox();
    assert.ok(legend.width>60 && legend.height<50,'Chart legend must remain readable');
    if(width===375){await page.screenshot({path:path.join(output,'dir-'+i+'-mobile.png'),fullPage:true,animations:'disabled'});report.screens.push('dir-'+i+'-mobile.png');}
   }
   await page.close();
  }
  const gallery=await browser.newPage({viewport:{width:1440,height:1000}});
  await gallery.goto(pathToFileURL(path.join(__dirname,'design-demos/thumbs.html')).href);
  await gallery.screenshot({path:path.join(output,'thumbs.png'),fullPage:true,animations:'disabled'});
  assert.equal(await gallery.locator('.tile').count(),6);
  assert.equal(await gallery.locator('a').count(),3);
  await gallery.close();
  assert.deepEqual(report.errors,[]);
  assert.deepEqual(report.network,[]);
  report.result='PASS';
 }catch(error){report.result='FAIL';report.failure=error.stack;throw error;}
 finally{fs.writeFileSync(path.join(output,'verification.json'),JSON.stringify(report,null,2));await browser.close();}
 console.log(JSON.stringify(report,null,2));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
