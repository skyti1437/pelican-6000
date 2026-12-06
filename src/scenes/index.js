// Stage I. An index of colour proofs, not the twenty finished paintings.
// Each proof may later replace the plate and inking functions independently.
const specs=[
 ['撒哈拉岩画','Saharan Rock Art','约公元前 4000 年','DDA068','44291F','923E25','FEDE99','216269','dune'],
 ['埃及壁画','Egyptian Wall Painting','约公元前 1300 年','F2D18D','243E42','A44B25','C68B3A','1F7180','egypt'],
 ['汉画像石拓片','Han Stone Rubbing','约公元 100 年','263B40','F4E9C9','ECBF79','C0CEB8','BC6041','stone'],
 ['唐代白描','Tang Line Drawing','约 750 年','F6E3CF','442F2C','A7392C','B27D72','356960','wind'],
 ['宋代山水','Song Landscapes','约 1000 年','C3D1C0','1B3935','813E2C','567E73','AD512E','ranges'],
 ['清明上河图','Along the River','约 1100 年','E5CA9E','423B2F','823622','AA8053','457470','river'],
 ['玛雅抄本','Maya Codex','约 1200 年','BD5C41','FFF2D5','FFE2AA','782C26','19565B','steps'],
 ['莫卧儿细密画','Mughal Miniature','约 1600 年','155451','FBEDC6','EBC279','B1BD8A','B84E30','palace'],
 ['八大山人写意','Bada Shanren','约 1690 年','E9E6D8','263936','96352B','99A592','346163','reed'],
 ['爪哇皮影戏','Wayang Kulit','约 1800 年','E6AC4B','492B20','6D3024','A14328','286365','shadow'],
 ['浮世绘','Ukiyo-e','1830 年代','92BFC8','133849','773638','F4E5C1','B84C2D','fuji'],
 ['星月夜','The Starry Night','1889 年','1C3863','FCE9B1','FFCF70','6A9BC4','B44F26','spiral'],
 ['呐喊','The Scream','1893 年','D56C48','321E24','472422','FDAC62','155663','fjord'],
 ['诺斯费拉图','Nosferatu','1922 年','38353A','F3E7CD','EEC68B','AA9492','A05842','stairs'],
 ['示波器矢量图','Oscilloscope','1950 年代','0C3732','C1F3BF','78E7AD','57CF8D','23926D','sine'],
 ['8-bit 像素游戏','Pixel Arcade','1980 年代','405490','FFF2CF','FFCE70','8BAADC','B74732','pixel'],
 ['早期聊天窗口','Instant Messaging','2000 年代','B6DBDE','164053','684033','457F94','D26339','chat'],
 ['蒸汽波','Vaporwave','2010 年代','976D9D','FFF2DB','FFF1C3','FDC7B2','366377','palm'],
 ['竖屏短视频','Vertical Video','2020 年代','382C42','FFEEE0','FF967B','D98383','18828C','tall'],
 ['代码美学','Code Aesthetics','2020 年代 · 大模型时代','183240','F0E9D8','88D3BF','5C9CA8','C5673E','code']
]
export const panels=specs.map(([name,en,era,paper,ink,accent,tone,trim,motif],i)=>({
 i,name,en,era,paper:'#'+paper,ink:'#'+ink,accent:'#'+accent,tone:'#'+tone,trim:'#'+trim,motif,number:String(i+1).padStart(2,'0')
}))
export const names=['序章',...panels.map(p=>p.name),'尾声 · 发布会']
