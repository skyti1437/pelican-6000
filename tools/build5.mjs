import {soundViewer} from './sound-viewer.mjs'
import {createHash} from 'node:crypto'
import fs from 'node:fs'
const folder='out/final',review=folder+'/review',source='out/stage-4'
fs.mkdirSync(review,{recursive:true})
await soundViewer(folder,'src/main/viewer5.js','完整版','20 幕　·　2 分 17 秒')
const track='/六千年鹈鹕-立体声配乐.wav'
fs.copyFileSync(folder+'/放映页.html','index.html')
if(!fs.existsSync(source+track)){
 console.log('Built index.html. The browser synthesizes the soundtrack locally.')
 process.exit(0)
}
const report=JSON.parse(fs.readFileSync(source+'/review/离线渲染.json'))
const buf=fs.readFileSync(source+track)
if(createHash('sha256').update(buf.subarray(44)).digest('hex')!==report.masterSHA256||buf.length!==137*48000*6+44)throw Error('音轨与离线记录不一致')
fs.copyFileSync(source+track,folder+track)
for(const id of ['离线渲染.json','分幕响度.json','乐谱与拟音.json','全片波形与频谱.jpg','蒸汽波变速与跳针.jpg']){
 if(fs.existsSync(source+'/review/'+id))fs.copyFileSync(source+'/review/'+id,review+'/'+id)
}
console.log('PCM',report.masterSHA256)
