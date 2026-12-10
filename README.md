# 剪纸风·九宫档案与收入两极 · Remotion 复刻

用 React、SVG 和 Remotion 重建的 35 秒剪纸风信息动画。棕软木板上钉着九张档案便签，穿插三段暗绿口播插叙，再用一张米色"哑铃结构"柱状图呈现收入两极，最后以三张拍立得"AI 案例档案"收尾。

对应动效片段：[f4807794-d1c0-441e-ba66-1a0c78c9874a](https://motionface.cc/?recording=f4807794-d1c0-441e-ba66-1a0c78c9874a)。

## 运行

需要 Node.js 22.18 或更新版本，以及 npm。

```bash
npm ci
npm run build
```

直接用浏览器打开 `dist/index.html` 即可观看，不需要启动服务器。程序与字体子集都内嵌在页面里，没有外部素材依赖，分享时单个 `dist` 文件夹即可。

播放条提供播放／暂停、拖动进度、重播和 0.5／1／1.5／2／3 倍速。空格切换播放；系统开启「减少动态效果」时初始暂停，切到后台时暂停。原参考视频没有音轨，因此成片与预览都是静音的。

需要编辑组件或查看逐帧时间轴时：

```bash
npm start
```

这会启动 Remotion Studio；它是开发工具，静态预览无需运行。

## 渲染

```bash
npm run render
```

生成 `delivery/papercut-nine-archive.mp4`，960×540、30 帧/秒、1068 帧（35.6 秒）、H.264、无音轨。首次运行时 Remotion 可能下载其使用的 Chrome Headless Shell。

也可以指定已安装的 Chrome，例如 Windows：

```bash
npm run render -- --browser-executable="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
```

导出单帧：

```bash
npm run still
# 自选帧（第 1050 帧是结尾附近的拍立得全貌）
npx remotion still src/index.ts PapercutNineArchive delivery/frame.png --frame=720
```

## 修改画面

| 文件 | 内容 |
| --- | --- |
| `src/Film.tsx` | 四类画面的组合与交叉淡化 |
| `src/timeline.ts` | 帧数、阶段、便签/柱子/拍立得的文案与登场时间、镜头参数 |
| `src/components/Cork.tsx` | 软木板纹理、图钉、便签、信封、拍立得底板 |
| `src/components/DarkInsert.tsx` | 暗绿口播插叙卡与线描人像 |
| `src/components/Bulletin.tsx` | 九宫便签档案 |
| `src/components/Chart.tsx` | 哑铃结构柱状图 |
| `src/components/Polaroid.tsx` | AI 案例档案的拍立得与人像 |
| `src/preview.tsx`、`src/preview.css` | 静态预览与播放控件 |

画面由代码逐帧生成，没有嵌入参考视频或用截图充当背景。改变当前帧即可还原该时刻的全部视觉状态；随机细节使用固定种子，倒放、跳转和导出可复现。播放控件不会渲染进成片。

## 结构

`src/timeline.ts` 是唯一事实源：所有视觉状态都由当前帧推导，倒放与任意跳转得到相同结果。`stateAt(frame)` 给出当前是口播卡、便签、柱状图还是拍立得阶段，以及便签弹入、柱子生长、标签落位、下划线描出等进度；`cameraAt(frame)` 在它之上对最近若干帧做加权平滑，避免镜头跳变。整体画面、镜头运动和预览都读取同一份状态，改一处即可保持同步。

字体为系统 Noto Sans SC 变体的字符子集，由 `scripts/make-font.py` 扫描源码用字后裁剪生成，随仓库提供；增加字幕时若用到子集以外的汉字，重新运行该脚本即可。

## 验证

```bash
npm run check
npm run build
npm run render
npm run verify
```

`check` 运行类型检查与时间轴单元测试；`verify` 需要 `ffmpeg`，会核对尺寸、帧率、时长，并完整解码成片。阶段分析见 [参考拆解](docs/REFERENCE-ANALYSIS.md)，本次验收记录见 [验证记录](docs/VALIDATION.md)。

复刻保留构图、节奏、主色和文案；软木纹理、人像线描、便签与拍立得细节经过矢量重建，属于近似还原，并非逐像素复制。

## 资源与许可

代码采用 MIT 许可。字体遵循随附的 [SIL OFL](public/OFL.txt)。参考视频与原始文案的权利归各自权利人，不属于本仓库的 MIT 代码许可。Remotion 的使用条件以其[官方许可](https://www.remotion.dev/license)为准。

源码、锁文件、字体和构建脚本均在仓库内。参考视频、分析中间帧与本地导出视频不提交。
