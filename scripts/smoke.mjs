import { readFileSync } from 'node:fs'
import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
const url = process.argv[2] || 'http://127.0.0.1:48118/datatunnel-website/'
const browser = await chromium.launch({
  executablePath:process.env.CHROMIUM_PATH || undefined,
  proxy:process.env.TEST_PROXY ? {server:process.env.TEST_PROXY}:undefined
})
try {
 const page=await browser.newPage()
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())})
 page.setDefaultTimeout(url.startsWith('https:') ? 60000 : 15000)
 const menu=page.getByLabel('切换文档版本')
 const search=page.getByRole('button',{name:'搜索文档'})
 async function open(path) {
   await page.goto(url+path,{waitUntil:'load',timeout:60000})
   await page.locator('.manual-select select:enabled').waitFor()
   await page.locator('.vp-doc h1').first().waitFor()
 }
 async function query(text,target) {
   await search.click()
   await page.locator('.search-input').fill(text)
   const result=page.locator('.results a[href*="'+target+'"]').first()
   await result.waitFor()
   console.log(text,await result.getAttribute('href'))
   await result.click()
   await page.waitForURL(u=>u.pathname.includes(target))
   await page.locator('.search-input').waitFor({state:'hidden'})
 }
 await open('')
 const {defaultVersion,versions}=JSON.parse(readFileSync('versions.json'))
 assert.equal(page.url(),url+defaultVersion+'/')
 for (const version of versions) {
   await open(version.id+'/')
   assert.equal(await menu.inputValue(),version.id)
 }
 await open('main/')
 await query('故障排查','troubleshooting')
 await menu.selectOption('3.5')
 await page.waitForURL(url+'3.5/')
 await query('分区字段','connectors/jdbc')
 await open('main/getting-started/build.html?src=test#test')
 await menu.selectOption('3.5')
 await page.waitForURL(url+'3.5/getting-started/build.html?src=test#test')
 await menu.selectOption('main')
 await page.waitForURL(url+'main/getting-started/build.html?src=test#test')
 for(const width of [320,375,390,768,960,1024,1280]){
   await page.setViewportSize({width,height:844})
   for(const path of ['main/','main/connectors/mysql.html','3.5/connectors/jdbc.html']){
     await open(path)
     await page.evaluate(()=>document.fonts.ready)
     const layout=await page.evaluate(()=>{
       const rects=['.VPNavBarTitle .title','select','.VPNavBarSearch button','.VPNavBarHamburger'].map(s=>document.querySelector(s)?.getBoundingClientRect()).filter(r=>r?.width).sort((a,b)=>a.x-b.x)
       return {width:document.documentElement.scrollWidth,nav:rects.map(r=>[Math.round(r.left),Math.round(r.right)]),
         tables:[...document.querySelectorAll('.vp-doc table')].filter(t=>t.scrollWidth>t.clientWidth&&!['auto','scroll'].includes(getComputedStyle(t).overflowX)).length}
     })
     console.log(width,path,JSON.stringify(layout))
     assert.equal(layout.width,width)
     assert.equal(layout.tables,0)
     layout.nav.forEach(([x,y],i)=>assert(x>=0&&y<=width&&(!i||x>=layout.nav[i-1][1])))
   }
   if(width===375){
     await open('main/')
     await page.locator('.VPLocalNav .menu').click()
     await page.locator('.VPSidebar.open').waitFor()
     await page.keyboard.press('Escape')
     await page.locator('.VPSidebar.open').waitFor({state:'hidden'})
     await query('连接器矩阵','/connectors/')
   }
 }
 assert.deepEqual(errors,[])
 console.log('PASS',url)
} finally {await browser.close()}
