import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, readFileSync, writeFileSync, renameSync, rmSync, mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'

const [action, arg, sha] = process.argv.slice(2)
const manifest = JSON.parse(readFileSync('versions.json'))
const git = (...args) => execFileSync('git', args, {encoding: 'utf8'})
if (action === 'check') {
  assert.match(arg, /^[a-f0-9]{40}$/)
  const before = JSON.parse(git('show', arg + ':versions.json'))
  for (const v of before.versions.filter(v => v.id !== 'main')) {
    assert.match(v.id, /^\d+\.\d+$/)
    assert.deepEqual(manifest.versions.find(item => item.id === v.id), v)
    git('diff', '--exit-code', arg, '--', 'history/' + v.id)
  }
} else {
  assert.equal(action, 'freeze')
  assert.match(arg, /^\d+\.\d+$/)
  assert.match(sha, /^[a-f0-9]{40}$/)
  const current = manifest.versions.find(v => v.id === 'main')
  assert.equal(sha, current.revision, 'product revision mismatch')
  assert(!manifest.versions.some(v => v.id === arg))
  assert.equal(git('status','--porcelain','--','docs','history','versions.json').trim(), '')
  const dir = 'history/' + arg
  assert(!existsSync(dir))
  mkdirSync(dir)
  try {
    cpSync('docs', dir, {recursive:true, filter:p=>p!=='docs/.vitepress'})
    manifest.versions.push({id:arg, revision:sha, label:arg+' 归档版', notice:'对应产品源码 '+sha.slice(0,12)+'。'})
    writeFileSync('versions.json.tmp',JSON.stringify(manifest,null,2)+'\n',{flag:'wx'})
    renameSync('versions.json.tmp','versions.json')
  } catch (error) {
    rmSync(dir,{recursive:true})
    throw error
  }
}
