import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import puppeteer from 'puppeteer-core'
import {fileURLToPath} from 'node:url'
import path from 'node:path'
export const root=fileURLToPath(new URL('../',import.meta.url));process.chdir(root)
export const exe=(key,cmd)=>process.env[key]||cmd
export const fm=exe('FFMPEG_PATH','ffmpeg'),fp=exe('FFPROBE_PATH','ffprobe')
export const chrome=process.env.CHROME_PATH
export const result=path.resolve('out');fs.mkdirSync(result+'/review',{recursive:true})
export const frameRate=Number(process.env.FPS||60)
export async function browser(gl=false){
 return await puppeteer.launch({headless:true,...(chrome?{executablePath:chrome}:{channel:'chrome'}),defaultViewport:{width:1920,height:1080,deviceScaleFactor:1},
   args:['--disable-background-networking','--disable-default-apps','--no-first-run','--disable-extensions','--mute-audio','--disable-renderer-backgrounding','--disable-background-timer-throttling','--disable-backgrounding-occluded-windows','--force-color-profile=srgb',...(gl?['--enable-unsafe-swiftshader']:['--disable-gpu'])]})
}
export async function onlyLocal(p){
 await p.setRequestInterception(true)
 p.on('request',r=>/^(file:|data:|blob:|about:)/.test(r.url())?r.continue():r.abort())
 p.on('pageerror',e=>console.error('browser:',e.message))
}
export function probe(file){return JSON.parse(execFileSync(fp,['-v','error','-show_streams','-show_format','-of','json',file],{encoding:'utf-8'}))}
