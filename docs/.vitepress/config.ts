import {defineConfig} from 'vitepress'
import {readdirSync,readFileSync,existsSync} from 'node:fs'
import {tokenize} from './search'
import manifest from '../../versions.json'
const id = process.env.MANUAL_VERSION || 'main'
const current = manifest.versions.find(v=>v.id===id)!
const root = manifest.base
const groups = [
 ['getting-started','快速入门'],['user-guide','作业与运维'],['connectors','连接器'],
 ['sql','SQL 语法'],['examples','场景示例'],['deployment','部署'],
 ['reference','参考'],['development','开发指南']
]
const sidebar = groups.filter(([dir])=>existsSync('docs/'+dir)).map(([dir,text])=>{
 const priority = ['index.md','introduction.md','build.md','installation.md','quick-start.md']
 const order = (p:string)=>priority.includes(p)?priority.indexOf(p):10
 const items = readdirSync('docs/'+dir).filter(p=>p.endsWith('.md')).sort((a,b)=>order(a)-order(b)||a.localeCompare(b)).map(file=>{
   const title=readFileSync('docs/'+dir+'/'+file,'utf8').match(/^# (.+)$/m)?.[1]
   if(!title) throw Error(file+' 缺少标题')
   return {text:title,link:'/'+dir+'/'+file.replace(/(index)?\.md$/,'')}
 })
 return {text,items,collapsed:dir!=='getting-started'}
})
export default defineConfig({
 title:'DataTunnel',description:'DataTunnel 中文用户手册 · Spark 数据集成、SQL 与连接器',
 lang:'zh-CN',base:root+id+'/',head:[['link',{rel:'icon',href:root+id+'/mark.svg'}]],
 themeConfig:{
    logo:'/mark.svg',manual:{root,current,versions:manifest.versions},
    nav:sidebar.filter(s=>['快速入门','连接器','SQL 语法','场景示例'].includes(s.text))
      .map(s=>({text:s.text,link:s.items[0].link,activeMatch:'^/'+s.items[0].link.split('/')[1]+'/'})),
    sidebar:[{text:'用户手册',link:'/'},...sidebar],
    socialLinks:[{icon:'github',link:'https://github.com/melin/datatunnel'}],
    outline:{label:'本页目录'},docFooter:{prev:'上一页',next:'下一页'},
    sidebarMenuLabel:'目录',returnToTopLabel:'返回顶部',darkModeSwitchLabel:'外观',
    darkModeSwitchTitle:'切换到深色模式',lightModeSwitchTitle:'切换到浅色模式',
    search: { provider: 'local', options: {
      miniSearch: { options: { tokenize }, searchOptions: { combineWith: 'AND', fuzzy: false } },
      translations: {
        button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
        modal: {
          displayDetails: '显示详情', resetButtonTitle: '清空搜索', backButtonTitle: '关闭搜索',
          noResultsText: '没有找到相关内容',
          footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
        }
      }
    }}
  }
})
