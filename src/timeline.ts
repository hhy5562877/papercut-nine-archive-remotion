// 单一事实源：所有视觉状态都由当前帧推导，支持倒放与任意跳转。
export const WIDTH = 960;
export const HEIGHT = 540;
export const FPS = 30;
export const FRAMES = 1068;
export const DURATION = FRAMES / FPS; // 35.6s

export const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));
export const ease = (x: number) => {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
};
export const progress = (t: number, a: number, b: number) => ease((t - a) / (b - a));
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
// 固定种子的伪随机：倒放、跳转、导出都可复现。
export const seed = (i: number) => {
  const n = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return n - Math.floor(n);
};

// 三种口播插叙卡的字幕
export const CAPTIONS = ['为了挖出真相', '把案例放在一起看', '需求背后究竟是谁'] as const;

// 九张档案便签的文案
export const NOTES = [
  {tag: '观众来信', title: '视频制作', data: '500–1,000 元/月'},
  {tag: '访谈笔记', title: '施工方案', data: '约 1,200 元/月'},
  {tag: '接单记录', title: '短剧与配图', data: '累计 17 次交付'},
  {tag: '访谈笔记', title: 'AI 素材包', data: '累计收入 125 元'},
  {tag: '案例回访', title: '企业自动化', data: '月入 30,000 元+'},
  {tag: '产品记录', title: '聊天小助手', data: '累计 7 万次使用'},
  {tag: '案例回访', title: '建筑顾问', data: '单月约 5 万元'},
  {tag: '观众来信', title: 'AI 混剪', data: '累计收益 9.4 元'},
  {tag: '访谈笔记', title: '作品集制作', data: '1,000–5,000 元/月'},
] as const;

// 柱状图五档与柱子高度比例（0-1）
export const BARS = [
  {label: '≤1千', h: 0.94, start: 13.55},
  {label: '1千–5千', h: 0.92, start: 14.05},
  {label: '5千–1万', h: 0.13, start: 15.0},
  {label: '1万–3万', h: 0.5, start: 15.9},
  {label: '≥3万', h: 0.56, start: 16.55},
] as const;

// 拍立得三张档案
export const PEOPLE = [
  {tab: '工地老师', caption: 'AI 辅助日常工作', start: 31.7},
  {tab: '内容创作者', caption: 'AI 辅助内容制作', start: 32.5},
  {tab: 'PPT 卖家', caption: 'AI 协助组织提纲', start: 33.3},
] as const;

// 镜头关键点：[时间(秒), 缩放, 聚焦X, 聚焦Y]
type Shot = [number, number, number, number];
const SHOTS: Shot[] = [
  [0, 1, 0, 0],
  [12.6, 1, 0, 0],
  [17.2, 1.07, -12, 6],
  [22.0, 1.06, 10, 0],
  [26.0, 1.0, 0, 0],
  [30.9, 1.0, 0, 0],
  [33.5, 1.07, 0, -8],
  [35.6, 1.1, 0, -6],
];

export const darkAt = (t: number) => {
  // 口播卡淡出后转向软木板/图表：淡出尾部让位给后景，不做"重叠在软木上半透明"的中间态。
  const a = 1 - progress(t, 1.2, 1.55); // 第一段：开场即满，1.55 前淡出
  const b = progress(t, 8.0, 8.3) * (1 - progress(t, 12.9, 13.25));
  const c = progress(t, 26.1, 26.45) * (1 - progress(t, 30.8, 31.1));
  return Math.max(a, b, c, 0);
};
export const darkCaption = (t: number) =>
  t < 5 ? CAPTIONS[0] : t < 15 ? CAPTIONS[1] : CAPTIONS[2];

export const stateAt = (frame: number) => {
  const t = clamp(frame, 0, FRAMES - 1) / FPS;

  // 便签逐张弹入
  const notePop = NOTES.map((_, i) => progress(t, 1.95 + i * 0.5, 2.45 + i * 0.5));
  // 柱状图生长
  const barGrow = BARS.map((b) => progress(t, b.start, b.start + 1.0));

  const chartTag = progress(t, 17.25, 17.75);
  const labelBase = progress(t, 17.5, 18.05);
  const labelPlus = progress(t, 19.75, 20.3);
  const underlineLow = progress(t, 17.55, 17.95);
  const underlineHigh = progress(t, 20.7, 21.15);

  const polaroidPop = PEOPLE.map((p) => progress(t, p.start, p.start + 0.55));

  const boardOpacity = progress(t, 1.15, 1.55) * (1 - progress(t, 7.85, 8.15));
  const chartOpacity = progress(t, 12.9, 13.25) * (1 - progress(t, 26.0, 26.25));
  const chartCard = progress(t, 13.0, 13.5);
  const polaroidOpacity = progress(t, 31.0, 31.45);

  const dark = darkAt(t);

  let next = SHOTS.findIndex((k) => k[0] > t);
  if (next < 0) next = SHOTS.length - 1;
  const a = SHOTS[Math.max(0, next - 1)];
  const b = SHOTS[next];
  const mix = progress(t, a[0], b[0]);
  const zoom = lerp(a[1], b[1], mix);
  const focusX = lerp(a[2], b[2], mix);
  const focusY = lerp(a[3], b[3], mix);

  return {
    t,
    dark,
    darkCaption: darkCaption(t),
    boardOpacity,
    chartOpacity,
    chartCard,
    polaroidOpacity,
    notePop,
    barGrow,
    chartTag,
    labelBase,
    labelPlus,
    underlineLow,
    underlineHigh,
    polaroidPop,
    zoom,
    focusX,
    focusY,
    endingTag: progress(t, 31.1, 31.55),
  };
};

export type State = ReturnType<typeof stateAt>;

// 对最近若干帧做加权平滑，避免镜头跳变。
export const cameraAt = (frame: number) => {
  const from = Math.max(0, frame - 12);
  let z = 0;
  let x = 0;
  let y = 0;
  let sum = 0;
  for (let f = from; f <= frame; f++) {
    const w = f - from + 1;
    const s = stateAt(f);
    z += s.zoom * w;
    x += s.focusX * w;
    y += s.focusY * w;
    sum += w;
  }
  return {zoom: z / sum, x: x / sum, y: y / sum};
};
