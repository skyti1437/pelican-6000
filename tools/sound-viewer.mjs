import {buildViewer} from './build-viewer.mjs'
import fs from 'node:fs'
export async function soundViewer(folder,entry,edition,caption){
const file=folder+'/放映页.html'
await buildViewer({entry,folder,edition,caption,remaining:0,
 items:[['full','全片 2′17″'],['early','序章与古画'],['world','折页与影戏'],['drama','油彩到荧光'],['screen','游戏到代码'],['tape','磁带跳针'],['outro','新闻发布会']]})
const css=`
header{padding-bottom:12px}main{width:min(96vw,calc((100dvh - 234px)*16/9),1920px)}
.sound{display:flex;align-items:center;justify-content:space-between;gap:12px;background:#0e181b;padding:0 19px 9px;font-size:12px;color:#a5bcb8}
.sound>span{display:flex;align-items:center;gap:14px}.sound #instrument{color:#f1d8ae;letter-spacing:.05em}
#volume{width:92px;min-width:25px;flex:none;margin:0}#mute[aria-pressed=true] .waves,#mute[aria-pressed=false] .cross{display:none}
#viewer:fullscreen canvas{width:min(100vw,calc((100dvh - 107px)*16/9))}
#viewer:fullscreen .sound{width:100%}.ct button:last-child{margin-left:0}.ct button:first-child{margin-right:auto}
@media(max-width:760px){.sound{font-size:11px;padding:0 9px 5px;gap:6px}.sound>span{gap:7px}#volume{width:64px}#soundState{display:none}.ct button:first-child{margin-right:0}main{width:95vw}}
@media(max-width:400px){#volume{width:56px}select{max-width:80px}.sound{font-size:10px}.ct button{height:28px}}
`
const controls='<div class="sound"><span><span id="soundState"></span><span id="instrument"></span></span><span><button id="mute" aria-label="静音" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M3 9H7L12 5V19L7 15H3Z"/><path class="waves" d="M15 9Q18 12 15 15M18 6Q24 12 18 18"/><path class="cross" d="M16 10L21 15M21 10L16 15"/></svg></button><input id="volume" type="range" min="0" max="1" step="0.01" value=".86" aria-label="音量"></span></div>'
let html=fs.readFileSync(file,'utf8').replace('</style>',css+'</style>').replace('</nav></section>','</nav>'+controls+'</section>')
 .replace('铺开画卷，正在落墨…','正在合成乐器，铺开画卷…').replace('20 幕画面已完成','立体声　 ·　 120 BPM').replace('空格 播放与暂停','M 静音　　空格 播放与暂停')
fs.writeFileSync(file,html)
}
