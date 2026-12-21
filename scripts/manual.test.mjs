import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import {mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync, existsSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {resolve,join} from 'node:path'

function fixture(t) {
  const cwd=mkdtempSync(join(tmpdir(),'dt-freeze-'))
  t.after(()=>rmSync(cwd,{recursive:true,force:true}))
  const run=(...args)=>execFileSync(args[0],args.slice(1),{cwd,stdio:'pipe',encoding:'utf8'}).trim()
  const write=(file,text)=>writeFileSync(join(cwd,file),text)
  return {cwd,run,write}
}

test('freeze is additive, source-bound and preserves the default', t=>{
  const {cwd,run,write}=fixture(t)
  const script=resolve('scripts/archive.mjs')
  const sha='a'.repeat(40)
  mkdirSync(join(cwd,'docs/.vitepress'),{recursive:true})
  mkdirSync(join(cwd,'history'))
  write('docs/index.md','# 手册')
  write('docs/.vitepress/config.ts','')
  write('versions.json',JSON.stringify({defaultVersion:'main',versions:[{id:'main',revision:sha}]}))
  run('git','init','-q')
  run('git','add','.')
  const commit=()=>run('git','-c','user.name=Fixture','-c','user.email=test@example.invalid','commit','-qam','test(docs): [TR-DOC-011] 验证归档','-m','Refs: TR-DOC-011')
  commit()
  const base=run('git','rev-parse','HEAD')
  const freeze=(v,s)=>run('node',script,'freeze',v,s)
  assert.throws(()=>freeze('../bad',sha))
  assert.throws(()=>freeze('5.0','b'.repeat(40)))
  freeze('5.0',sha)
  assert.equal(readFileSync(join(cwd,'history/5.0/index.md'),'utf8'),'# 手册')
  assert(!existsSync(join(cwd,'history/5.0/.vitepress')))
  assert.equal(JSON.parse(readFileSync(join(cwd,'versions.json'))).defaultVersion,'main')
  run('git','add','.')
  commit()
  run('node',script,'check',base)
  assert.throws(()=>freeze('5.0',sha))
  write('history/5.0/index.md','edited')
  assert.throws(()=>run('node',script,'check',run('git','rev-parse','HEAD')))
})

test('reject missing anchors and broken routes',t=>{
  const {write,run}=fixture(t)
  const check=()=>run('python3','-B','-c',`import sys; sys.path.insert(0,${JSON.stringify(resolve('scripts'))}); import links; links.check(links.Path('.'))`)
  write('index.html','<a href="page.html#标题">link</a>')
  assert.throws(check)
  write('page.html','<h1 id="other">标题</h1>')
  assert.throws(check)
  write('page.html','<h1 id="标题">标题</h1>')
  assert.match(check(),/1 internal/)
})
