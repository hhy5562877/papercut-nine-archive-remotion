# 验证记录

本次验收在本地完成，命令与结果如下。

## 检查项

- `npm run check`：TypeScript 类型检查通过；`node --test` 时间轴单测 4 项全过（数据条数、整段 1068 帧状态合法、逆序=顺序逐帧相同、各阶段末位稳定）。
- `npm run build`：生成 `dist/index.html`（约 714 KB，字体子集内嵌），可直接浏览器打开。
- `npm run render`：生成 `delivery/papercut-nine-archive.mp4`。
- `npm run verify`：核对尺寸、帧率、时长并完整解码。

## 成片元数据

- 尺寸 960×540（与参考一致）
- 帧率 30 fps
- 帧数 1068（35.6 秒，与参考一致）
- 编码 H.264，无音轨（参考视频无音轨）
- 完整解码无错误帧

## 抽帧核对

- 0.5s / 12.0s / 30.5s：暗绿口播插叙卡，字幕分别为"把案例放在一起看"／"把案例放在一起看"／"需求背后究竟是谁"。
- 3.0s / 7.0s：软木板九宫便签档案，便签逐张弹入。
- 14.0s / 17.0s / 24.0s：米色哑铃结构柱状图，卡纸、标签、柱子生长、红色下划线依次出现。
- 33.0s / 35.2s：拍立得 AI 案例档案，三张卡片弹入后完整显示。

## 复现

```bash
npm ci
npm run check
npm run build
npm run render
npm run verify
```
