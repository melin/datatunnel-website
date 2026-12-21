import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {posix as path} from 'node:path'

const repo = process.argv[2] || '../datatunnel'
const git = (...args) => execFileSync('git',['-C',repo,...args],{encoding:'utf8'})
const {revision} = JSON.parse(readFileSync('versions.json')).versions.find(v=>v.id==='main')
const files = new Set(git('ls-tree','-r','--name-only',revision).trim().split('\n'))
const dirs = /^(getting-started|user-guide|deployment|sql|connectors|examples|reference|development)\//
for (const file of files) {
  if (!file.startsWith('docs/') || !file.endsWith('.md')) continue
  const relative = file.slice(5)
  if (relative!=='README.md' && !dirs.test(relative)) continue
  const dest = file.replace(/README\.md$/,'index.md')
  const md = git('show',revision+':'+file).replace(/\]\(([^)]+)\)/g,(all,href)=>{
    if (/^(https?:|#)/.test(href)) return all
    const target = path.join(path.dirname(file),href.split('#')[0])
    if(!files.has(target)) throw Error(file+' → '+target)
    if(target.startsWith('docs/')) return all.replace('README.md','index.md')
    return '](https://github.com/melin/datatunnel/blob/'+revision+'/'+target+')'
  })
  mkdirSync(path.dirname(dest),{recursive:true})
  writeFileSync(dest,md)
}
