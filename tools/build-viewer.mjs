import {build} from 'esbuild'
import fs from 'node:fs'
import './env.mjs'
export async function buildViewer({entry,folder,edition,caption,remaining,items}){
const js=(await build({entryPoints:[entry],target:'es2020',bundle:true,minify:true,write:false,loader:{'.png':'dataurl'}})).outputFiles[0].text
const css=`
main{width:min(96vw,calc((100dvh - 205px)*16/9),1920px)}
.ct{display:flex;align-items:center;margin:14px 0 0;gap:7px;flex-wrap:wrap}
.ct button{width:auto;font-size:13px;height:34px;padding:0 14px;border:1px solid #526062;border-radius:18px;white-space:nowrap}
.ct button[aria-pressed=true]{color:#172524;background:#eed5aa;border-color:#eed5aa}
.ct button:last-child{margin-left:auto}#viewer{position:relative}
#waiting{position:absolute;top:43%;left:0;width:100%;text-align:center;color:#d3c4a5;font:17px "Songti SC",serif;letter-spacing:.1em}
footer{padding-top:12px}
@media(max-width:760px){.ct{gap:5px;margin-top:10px}.ct button{font-size:11px;height:28px;padding:0 8px}.ct button:last-child{margin-left:0}.ct em{display:none}select{max-width:94px}footer{padding-top:10px}main{min-width:0;width:95vw}#waiting{font-size:13px}}
@media(max-width:400px){button#expand{display:none}.ct button{padding:0 6px;font-size:10px}select{max-width:83px}}
`
const controls='<div class="ct" aria-label="放映范围">'+items.map(([id,name])=>'<button data-cut="'+id+'">'+name+'</button>').join('')+'</div>'
const html=fs.readFileSync('preview/shell.template','utf8')
.replaceAll('第一阶段',edition).replace('无声动态分镜',caption).replace('<main>','<main inert>')
.replace('footer span:last-child','footer>span:last-child')
.replace('</style>',css+'</style>').replace('<canvas','<div id="waiting">铺开画卷，正在落墨…</div><canvas')
.replace('class="duration"','class="duration" id="total"').replace('<footer>',controls+'<footer>')
.replace('六千年骑行　 /　 20 幕标名色稿','全片位置　<span id="clock">00:00</span>　 ·　 '+(remaining===0?'20 幕画面已完成':'其余 '+remaining+' 幕为色稿'))
.replace('%%SCRIPT%%',()=>js.replaceAll('</script','<\\/script'))
fs.mkdirSync(folder,{recursive:true});fs.writeFileSync(folder+'/放映页.html',html)
console.log(folder+'/放映页.html',html.length,'characters')
}
