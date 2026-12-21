import {execFileSync} from 'node:child_process'
import {cpSync,existsSync,mkdirSync,mkdtempSync,readFileSync,readdirSync,rmSync,symlinkSync,writeFileSync} from 'node:fs'
import {resolve,dirname,join} from 'node:path'
import {tmpdir} from 'node:os'
const manifest=JSON.parse(readFileSync('versions.json'))
const {base,defaultVersion,versions}=manifest
if(!versions.some(v=>v.id==='main') || base!=='/datatunnel-website/' || !versions.some(v=>v.id===defaultVersion)
 || versions.some(v=>! /^(main|\d+\.\d+)$/.test(v.id)||! /^[a-f0-9]{40}$/.test(v.revision))
 || new Set(versions.map(v=>v.id)).size!==versions.length) throw Error('版本清单无效')
const temp=mkdtempSync(join(tmpdir(),'dt-manual-'))
const site=join(temp,'site')
try{
 for(const v of versions){
  const dir=join(temp,v.id)
  const docs=join(dir,'docs')
  const out=join(site,v.id)
  cpSync(v.id==='main'?'docs':'history/'+v.id,docs,{recursive:true,filter:p=>!p.endsWith('/.vitepress')})
  cpSync('docs/.vitepress',join(docs,'.vitepress'),{recursive:true,filter:p=>!/(cache|dist)$/.test(p)})
  if(!existsSync(join(docs,'public'))) cpSync('docs/public',join(docs,'public'),{recursive:true})
  for(const file of ['versions.json','package.json'])cpSync(file,join(dir,file))
  symlinkSync(resolve('node_modules'),join(dir,'node_modules'),'dir')
  execFileSync(resolve('node_modules/.bin/vitepress'),['build','docs','--outDir',out],{
    cwd:dir,stdio:'inherit',env:{...process.env,MANUAL_VERSION:v.id}
  })
  const pages=readdirSync(out,{recursive:true}).filter(p=>p.endsWith('.html')&&p!=='404.html').sort()
  if(!pages.includes('index.html'))throw Error(v.id+' 缺少首页')
  writeFileSync(join(out,'pages.json'),JSON.stringify(pages))
 }
 const primary=join(site,defaultVersion)
 for(const page of JSON.parse(readFileSync(join(primary,'pages.json')))){
  const target=base+defaultVersion+'/'+page.replace(/(^|\/)index\.html$/,'$1')
  const dest=join(site,page)
  mkdirSync(dirname(dest),{recursive:true})
  writeFileSync(dest,'<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>DataTunnel 用户手册</title><script>location.replace('+JSON.stringify(target)+'+location.search+location.hash)</script><a href="'+target+'">打开用户手册</a></html>')
 }
 cpSync(join(primary,'404.html'),join(site,'404.html'))
 cpSync('versions.json',join(site,'versions.json'))
 writeFileSync(join(site,'.nojekyll'),'')
 const output=resolve('site',base.slice(1))
 rmSync(output,{recursive:true,force:true})
 cpSync(site,output,{recursive:true})
}finally{rmSync(temp,{recursive:true,force:true})}
