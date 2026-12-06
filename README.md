# 6000 年鹈鹕 · The Pelican Test

> 人类自古以来就痴迷于画鹈鹕骑自行车。早在自行车被发明之前。

![鹈鹕测试。二十幕原画与同一位骑手](media/cover.jpg)

一部 2 分 17 秒的虚构艺术史短片。一只鹈鹕沿着同一条路，从撒哈拉岩画骑进代码编辑器。跨过一扇画框，时间、笔法和乐器一起改变。画面由 Canvas 2D 逐帧绘制，音乐、链条、快门和车铃都由 Web Audio 合成。全片在 AI 辅助下完成。

## 直接看

[在 B 站观看首发成片](https://www.bilibili.com/video/BV1iTC3zJEXJ)

下载并解压源码，用桌面 Chrome 打开根目录的 [index.html](index.html)。场景、绘制程序、音色与笔触全部内嵌，断网也能播放。点击播放后出声，按 M 静音。空格暂停或继续，左右键跳一秒，逗号和句号逐帧移动。下拉菜单可跳到任何一幕。

| 片中位置 | 可以留意的细节 |
| --- | --- |
| 00:29 | 巨峰下有一只很小的鹈鹕。等镜头靠近，再看它有没有在踩踏板。 |
| 00:35 | 虹桥上两只轮子分别寻找着地点。 |
| 01:29 | 默片中的影子在强拍上接通了示波器。 |
| 01:38 | 鹈鹕接到金币。四声道配乐临时借出一个声部。 |
| 01:49.5 | 商场磁带跳针，鹈鹕和胸像交换四次相同的眼神。 |
| 02:05 | 展墙上有 21 个位置，新闻发布会开始。 |

## 构建和渲染

重建需要 Node.js 20 或以上。渲染、离线音频和测试还需安装 Chrome。导出和验证 MP4 用到带 libx264 的 ffmpeg 及 ffprobe。在非默认安装环境中，可设置 `CHROME_PATH`、`FFMPEG_PATH`、`FFPROBE_PATH`。字体来自系统，不同环境的字形与间距可能略有变化。

```sh
npm ci --ignore-scripts
npm run build
npm run check
npm run cover
```

`build` 会重建单文件放映页。`check` 验证过框、逆序定位、踏板和播放控制。`cover` 用 20 幕的原生绘制函数重排两种比例的封面，输出在 `out/covers`。

```sh
npm run render
npm run proof
npm run verify
npm run live
```

`render` 合成 48 kHz 立体声 WAV，再由 Puppeteer 逐帧绘制、ffmpeg 编码。输出目录为 `out/final`，内含 1080p 成片、720p 有声及无声预览。全长 137 秒，60 fps 共 8,220 帧。可用 `WORKERS=1 npm run render` 降低内存占用，或用 `RESUME=0 npm run render` 放弃分段缓存。只需合成配乐时运行 `npm run audio`，结果在 `out/stage-4`。

`proof` 生成接触表，`verify` 对导出文件执行解码、时间戳、黑帧和声画落点检查。`live` 在浏览器中实时复播并采集音频总线，建议单独运行。两个笔触图集已随源码提供，修改它们时可运行 `npm run brushes` 重新制版。

## 改一幕

- [场景一览](docs/scenes.md) 列出全部 20 个入口及其时间。观察一个固定时刻时，可以在放映页加载完成后调用 `window.transport.set(89.15)`。
- [时间轴](src/beat/timeline.js) 按 120 BPM 运行。每 6 秒过框，踏板一秒转一圈。各幕共用[腿部与曲柄的运动计算](src/rig/pose.js)。
- [长卷调度](src/main/scroll.js) 在同一姿态上切换材质。[封面排版](src/main/cover.js) 直接调用各幕画层与最后一幕的矢量骨架。
- [乐谱](audio/score.js)、[音色](audio/voices.js)和[磁带处理](audio/tape.js)均由代码描述。浏览器播放与离线导出共用一套乐谱。

## 创意来源与许可

创意源于 [The Pelican Test](https://github.com/RoyceBella-commits/The-Pelican-Test)，制作方法参考 [《67：一部藝術史》](https://github.com/Tunai-0511/meme67-art-history)。本版独立实现骑手、绘图、场景、音乐和导出流程，没有导入参考项目的源代码、视频、帧图、配音或音轨。

代码、随附绘图所需的笔触和技术文档按 [MIT](LICENSE) 许可。成片、封面、录制的音乐及独立发行的美术素材见[媒体使用说明](LICENSE-MEDIA.md)。构建工具及第三方组件见[第三方说明](THIRD_PARTY_NOTICES.md)。
