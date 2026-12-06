// 04 唐代白描 / A line drawing on warm paper.
import {initInk,silkOn} from '../kit/ink.js'
import {sheet,alpha,text,Serif,Song,rng,dot,rect} from '../kit/pen.js'
import {smooth} from '../beat/timeline.js'
import {at,ink,edge,press,soot,paper,umber,pale} from './tang/quill.js'
import {attendant,flutter} from './tang/court.js'
import {rider} from './tang/rider.js'
let ground,left,right,heading
function cloud(c,x,y,k,a,flip=false){
 at(c,x,y,flip?-k:k,()=>{
  ink(c,'M-311 51 C-238 35 -157 55 -115 24 C-99 12 -98 -27 -69 -24 C-56 -56 -29 -58 -12 -44 C5 -100 74 -83 71 -34 C114 -30 118 21 85 22 Q62 21 69 6 Q77 -5 84 4 M-67 -24 C-34 -33 -35 9 -56 9 Q-70 9 -64 -3 M-12 -43 Q-1 -30 -4 -22 M69 -34 Q55 -37 38 -28 C13 -15 16 12 33 17 C52 25 54 7 46 3 M-252 66 C-206 57 -128 76 -76 43 C-12 4 0 31 35 39 C102 60 131 11 236 17',1.58,pale)
  ink(c,'M-8 -23 Q1 -67 31 -64 Q59 -63 58 -35 M-90 12 Q-74 33 -47 23 C-19 13 -23 -16 -41 -20 M-116 45 Q-98 33 -91 20 M64 27 Q95 50 162 20 M-274 57 Q-196 47 -146 51 M-66 58 Q-33 26 5 37 Q68 65 117 42 M96 -8 C121 8 158 -1 175 -7 C207 -17 265 7 333 -28',1.04,pale)
 },a,k)
}
function sprays(c,x,y,k,seed,flip=false){
 const r=rng(seed)
 at(c,x,y,flip?-k:k,()=>{
  for(let i=0;i<12;i++){
   const q=i/11-.5
   at(c,0,0,.38+r()*.8,()=>{
    edge(c,'M-1 0 Q-29 -65 15 -116 Q-12 -66 4 -47 Q15 -23 -1 0Z',1.4,umber)
    ink(c,'M0 -3 Q-18 -62 5 -100',.84,umber)
   },q*2.92)
  }
  ink(c,'M-2 0 Q-27 -89 -86 -92 M1 0 Q-57 -61 -97 -51 M0 0 Q2 -70 82 -104 M1 -6 Q33 -64 115 -65',1.5,umber)
  for(let [x,y,a] of [[-82,-92,-.66],[-97,-51,-1.16],[82,-104,.77],[115,-65,1.21]])at(c,x,y,.82+r()*.3,()=>{
   edge(c,'M1 13 Q-23 4 -18 -9 Q-17 -17 -7 -9 Q-12 -19 -4 -24 Q7 -29 9 -15 Q30 -22 24 -7 Q21 2 1 13Z',1.64,umber)
   ink(c,'M0 11 Q-15 -1 -6 -11 Q4 -12 7 1 M0 11 Q3 -6 20 -8 M0 9 Q-15 4 -16 -10 M-6 -13 Q0 -18 6 -10 M6 8 Q11 1 22 -2',1.22,umber)
  },a)
 },0,k)
}
function page(c){
 const r=rng(4671)
 rect(c,-500,-70,2000,1140,paper)
 const tint=c.createLinearGradient(0,-50,0,1030)
 tint.addColorStop(0,'#a1793214');tint.addColorStop(.21,'#f9eece05');tint.addColorStop(.73,'#fef8e609');tint.addColorStop(1,'#b1823c1a')
 rect(c,-500,-70,2000,1140,tint)
 silkOn(c,-500,-70,2000,1140,.78)
 for(let j=0;j<6500;j++)dot(c,r()*2000-500,-70+r()*1140,r()*.86+.09,j%3?'#74511713':'#faecd994')
 alpha(c,.72,()=>{
  cloud(c,-319,125,.76,-.09);cloud(c,1300,125,.85,.21,true)
  cloud(c,1254,659,1.23,-.19,true);cloud(c,-205,607,.91,.17)
  cloud(c,101,708,.48,-.26);cloud(c,915,708,.52,.23,true)
  cloud(c,552,947,1.05,-.03,true)
  cloud(c,918,100,.54,-.32,true)
 })
 // Long broken brush lines hold the lane level at the two mounts.
 ink(c,'M-510 804 C-261 812 -206 803 1 805 C232 808 406 800 553 804 C730 810 876 805 1000 805 Q1318 805 1521 806 M-494 829 Q-230 840 34 827 C138 821 167 827 263 826 M765 825 C981 831 1252 814 1502 827',1.71,umber)
 ink(c,'M-341 784 Q-220 794 -98 777 M-49 776 Q43 783 147 773 M526 818 Q643 816 749 820 M918 778 Q991 770 1016 779 M1026 783 Q1217 764 1388 780 M-180 841 Q-40 854 153 835 M883 834 C997 845 1185 819 1277 833',1.1,pale)
 for(let i=0;i<67;i++){
  const x=r()*2000-500,y=796+r()*34
  press(c,[[x-15*r(),y],[x+5,y-r()*2],[x+r()*48,y-.3]],.83,pale)
 }
 alpha(c,.79,()=>{
  sprays(c,-325,902,1.22,435);sprays(c,-114,957,1.32,354,true)
  sprays(c,1130,957,1.07,124);sprays(c,1356,913,1.53,203,true)
  sprays(c,68,938,.68,121);sprays(c,985,945,.63,12,true)
  ink(c,'M-542 886 Q-357 875 -252 928 Q-138 986 76 949 Q105 942 202 952 M863 960 Q945 954 1017 956 Q1214 986 1316 938 Q1446 896 1516 914 M-402 919 Q-353 912 -270 936 M-188 959 Q-104 982 -4 966 M1118 977 Q1235 976 1294 954',1.72,umber)
 })
}
function title(c){
 const kai='"Kaiti SC","STKaiti",'+Song
 const r=rng(1973)
 for(let j=0;j<4;j++){
  at(c,125+(j%2?-2:1),91+52*j,1,()=>text(c,'唐代白描'[j],0,0,54,kai,soot,'center','600'),j%2?.023:-.028)
 }
 for(let [j,ch] of [...'吳帶當風'].entries())text(c,ch,55,83+26.5*j,22.5,kai,umber,'center','500')
 at(c,55,203,1,()=>{
  rect(c,-17,-23,34,46,'#a43d2b')
  c.strokeStyle=paper;c.lineWidth=.85;c.strokeRect(-14.4,-20.3,28.8,40.6)
  text(c,'行',0,-1,18,kai,paper,'center','600');text(c,'風',0,17,18,kai,paper,'center','600')
  for(let j=0;j<70;j++)dot(c,r()*34-17,r()*46-23,.15+.84*r(),'#f6ebc798')
 },-.055)
 text(c,'Tang Line Drawing',13,282,24,Serif,soot,'left','italic',.24)
 text(c,'约 750 年',3,251,20.6,Song,umber,'left','600',1.3)
}
export async function init(){
 if(ground)return
 await initInk()
 ground=sheet(2000,1140,1.38,g=>{g.translate(500,70);page(g)})
 left=sheet(524,690,1.68,g=>attendant(g,312,190,1.02,false))
 right=sheet(650,757,1.68,g=>attendant(g,294,184,1.14,true))
 heading=sheet(276,382,1.8,title)
}
export function paint(c,s){
 c.drawImage(ground,-500,-70,2000,1140)
 // As the page opens the attendants enter with its outer folds. Their hands
 // and fan stay inside the side panels when the binding closes on the rider.
 const drift=184*(1-smooth(.04,.98,s.focus))
 flutter(c,s.u,drift)
 c.drawImage(left,-447-drift,105,524,690)
 c.drawImage(right,817+drift,70,650,757)
 attendant(c,-135-drift,295,1.02,false,s.u)
 attendant(c,1111+drift,254,1.14,true,s.u)
 alpha(c,s.title*smooth(1.02,1.59,s.u),()=>c.drawImage(heading,0,0,276,382))
 // Three small trains of windblown petals rotate through the gaps in the linework.
 for(let j=0;j<13;j++){
  const t=s.u*.88+j*4.1
  const x=-400+((j*353+2380-64*t)%1850+1850)%1850,y=158+(j*193)%622+Math.sin(t*1.45)*28
  const clear=1-smooth(-141,-90,x)*(1-smooth(224,275,x))*(1-smooth(346,386,y))
  const a=smooth(115,248,Math.abs(x-s.x))+smooth(138,211,Math.abs(y-544))
  alpha(c,clear*Math.min(.79,a*.82),()=>at(c,x,y,.71+j%3*.2,()=>{
   edge(c,'M-11 2 C-6 -5 1 -9 4 -4 Q14 -5 11 -1 Q9 7 -11 2Z',1.2,umber)
   ink(c,'M-8 1 Q0 0 5 -3',.89,pale)
  },Math.sin(t)*.94))
 }
}
export const actor=rider
