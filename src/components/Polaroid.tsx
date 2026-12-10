import React, {useId} from 'react';
import {PEOPLE} from '../timeline';
import {Label, Pin, Polaroid as PolaroidCard} from './Drawing';

// 剪纸风人像（矢量线描）
const Portrait = ({variant}: {variant: 0 | 1 | 2}) => {
  const id = useId().replace(/:/g, '');
  const skin = '#e2bb9a';
  const sketch = '#c7b49c';
  if (variant === 0) {
    // 工地老师：老人，卡其工装，白色安全帽，深色裤
    return (
      <g transform="translate(0 0)">
        <defs>
          <linearGradient id={`bg${id}`} x2="0" y2="1">
            <stop stopColor="#cdd6c9" />
            <stop offset="1" stopColor="#bcd0bf" />
          </linearGradient>
        </defs>
        <g style={{filter: 'drop-shadow(0 2px 2px rgba(0,0,0,.25))'}}>
          {/* 安全帽 */}
          <path d="M-30 -78 q30 -26 60 0 q6 6 -2 8 q-28 -10 -56 0 q-8 -2 -2 -8 Z" fill="#efece2" stroke={sketch} strokeWidth="1.2" />
          <path d="M-32 -70 h64 q4 0 4 4 h-72 q0 -4 4 -4 Z" fill="#efece2" stroke={sketch} strokeWidth="1.2" />
          {/* 头 */}
          <path d="M-24 -66 q24 -12 46 2 q10 12 2 30 q-10 18 -30 14 q-20 -4 -22 -24 q-2 -16 4 -22 Z" fill={skin} stroke={sketch} strokeWidth="1" />
          {/* 灰白头发 */}
          <path d="M-24 -64 q16 -8 34 -2 q6 2 4 8 q-14 -6 -28 -4 q-8 2 -10 8 Z" fill="#9a938a" />
          {/* 眉眼、笑 */}
          <path d="M-10 -52 q5 -3 10 0 M2 -52 q5 -3 10 0" fill="none" stroke="#5a4636" strokeWidth="1" strokeLinecap="round" />
          <path d="M-14 -42 q14 8 30 0" fill="none" stroke="#a05a4a" strokeWidth="1.3" strokeLinecap="round" />
          {/* 工装外套 */}
          <path d="M-48 4 q20 -18 48 -12 q30 8 34 40 l4 74 q-44 12 -86 2 l-4 -74 q0 -22 4 -30 Z" fill="#c9b088" stroke={sketch} strokeWidth="1.2" />
          <path d="M-14 -6 q14 10 26 2" fill="none" stroke="#8a7856" strokeWidth="1.2" />
          {/* 衣领 */}
          <path d="M-14 -4 l14 20 l-20 8 Z" fill="#bda678" stroke={sketch} strokeWidth="1" />
          {/* 手臂 */}
          <path d="M-44 20 q-8 46 6 62" fill="none" stroke="#c9b088" strokeWidth="15" strokeLinecap="round" />
          <path d="M36 24 q10 44 -2 60" fill="none" stroke="#c9b088" strokeWidth="15" strokeLinecap="round" />
          {/* 深色裤 */}
          <path d="M-30 108 q-4 40 2 62 q16 6 32 0 q-2 -34 2 -60 Z" fill="#3c3833" stroke={sketch} strokeWidth="1" />
          <path d="M0 110 q4 38 8 58 q16 4 28 -4 q-6 -30 -8 -54 Z" fill="#44403a" stroke={sketch} strokeWidth="1" />
          {/* 鞋 */}
          <path d="M-34 170 q-4 12 6 14 q14 4 24 -2 q4 -8 -2 -12 q-14 4 -28 0 Z" fill="#3a3631" />
          <path d="M2 168 q-2 12 8 14 q16 2 22 -4 q2 -10 -6 -12 q-12 4 -24 2 Z" fill="#3a3631" />
          {/* 手 */}
          <circle cx="-38" cy="84" r="9" fill={skin} stroke={sketch} strokeWidth="1" />
          <circle cx="38" cy="86" r="9" fill={skin} stroke={sketch} strokeWidth="1" />
        </g>
      </g>
    );
  }
  if (variant === 1) {
    // 内容创作者：女性，绿毛衣，白裤
    return (
      <g>
        <defs>
          <linearGradient id={`bg${id}`} x2="0" y2="1">
            <stop stopColor="#d3ddd2" />
            <stop offset="1" stopColor="#c3d4c6" />
          </linearGradient>
        </defs>
        <g style={{filter: 'drop-shadow(0 2px 2px rgba(0,0,0,.25))'}}>
          {/* 短发 */}
          <path d="M-26 -74 q28 -18 52 2 q10 12 4 30 q-4 -18 -10 -24 q-18 -8 -34 -2 q-10 4 -14 20 q-6 -16 2 -26 Z" fill="#2f2b28" />
          {/* 头 */}
          <path d="M-22 -70 q22 -12 44 2 q10 12 2 30 q-10 16 -28 12 q-18 -4 -20 -22 q-2 -14 2 -20 Z" fill={skin} stroke={sketch} strokeWidth="1" />
          {/* 眼镜 */}
          <rect x="-16" y="-54" width="16" height="12" rx="4" fill="none" stroke="#5a4636" strokeWidth="1.3" />
          <rect x="6" y="-54" width="16" height="12" rx="4" fill="none" stroke="#5a4636" strokeWidth="1.3" />
          <path d="M0 -50 h6" stroke="#5a4636" strokeWidth="1.2" />
          {/* 笑 */}
          <path d="M-12 -34 q12 8 26 0" fill="none" stroke="#a05a4a" strokeWidth="1.3" strokeLinecap="round" />
          {/* 绿毛衣 */}
          <path d="M-44 2 q20 -16 46 -10 q28 8 32 40 l4 72 q-46 12 -84 2 l-4 -74 q0 -20 6 -30 Z" fill="#7fae7f" stroke={sketch} strokeWidth="1.2" />
          <path d="M-12 -6 q12 10 26 2" fill="none" stroke="#5c8a5c" strokeWidth="1.2" />
          {/* 手臂 */}
          <path d="M-42 22 q-6 46 8 60" fill="none" stroke="#7fae7f" strokeWidth="14" strokeLinecap="round" />
          <path d="M36 24 q8 44 -4 58" fill="none" stroke="#7fae7f" strokeWidth="14" strokeLinecap="round" />
          {/* 白裤 */}
          <path d="M-28 106 q-4 42 2 66 q16 6 30 0 q-2 -36 2 -62 Z" fill="#eee9df" stroke={sketch} strokeWidth="1" />
          <path d="M0 108 q4 40 8 60 q16 4 26 -4 q-6 -30 -8 -56 Z" fill="#f2ede4" stroke={sketch} strokeWidth="1" />
          {/* 白鞋 */}
          <path d="M-32 172 q-4 12 6 14 q14 4 24 -2 q4 -8 -2 -12 q-14 4 -28 0 Z" fill="#f4f0e7" stroke={sketch} strokeWidth=".8" />
          <path d="M2 170 q-2 12 8 14 q16 2 22 -4 q2 -10 -6 -12 q-12 4 -24 2 Z" fill="#f4f0e7" stroke={sketch} strokeWidth=".8" />
          {/* 手 */}
          <circle cx="-36" cy="82" r="9" fill={skin} stroke={sketch} strokeWidth="1" />
          <circle cx="36" cy="84" r="9" fill={skin} stroke={sketch} strokeWidth="1" />
        </g>
      </g>
    );
  }
  // PPT 卖家：男性，蓝衬衫蓝外套
  return (
    <g>
      <defs>
        <linearGradient id={`bg${id}`} x2="0" y2="1">
          <stop stopColor="#d8d2ca" />
          <stop offset="1" stopColor="#cfc4bb" />
        </linearGradient>
      </defs>
      <g style={{filter: 'drop-shadow(0 2px 2px rgba(0,0,0,.25))'}}>
        {/* 短发 */}
        <path d="M-24 -76 q28 -16 50 2 q8 10 4 26 q-6 -16 -12 -20 q-16 -6 -30 -2 q-10 4 -14 18 q-4 -16 2 -24 Z" fill="#2f2b28" />
        {/* 头 */}
        <path d="M-22 -72 q22 -10 44 2 q10 12 2 30 q-10 16 -28 12 q-18 -4 -20 -22 q-2 -14 2 -20 Z" fill={skin} stroke={sketch} strokeWidth="1" />
        {/* 眉眼 */}
        <path d="M-10 -56 q5 -3 10 0 M2 -56 q5 -3 10 0" fill="none" stroke="#5a4636" strokeWidth="1" strokeLinecap="round" />
        <path d="M-12 -36 q12 6 26 0" fill="none" stroke="#a05a4a" strokeWidth="1.3" strokeLinecap="round" />
        {/* 蓝外套 */}
        <path d="M-46 2 q20 -18 48 -12 q28 8 32 40 l4 74 q-46 12 -86 2 l-4 -74 q0 -22 6 -30 Z" fill="#4a6fa5" stroke="#7a94b4" strokeWidth="1.2" />
        {/* 白衬衫内衬 */}
        <path d="M-12 -6 l12 24 l24 -6 l-4 -14 Z" fill="#f0ece2" stroke="#9fb0c6" strokeWidth="1" />
        <path d="M-2 8 l10 40 l8 -2" fill="none" stroke="#9fb0c6" strokeWidth="1" />
        {/* 手臂 */}
        <path d="M-44 22 q-6 46 8 60" fill="none" stroke="#4a6fa5" strokeWidth="15" strokeLinecap="round" />
        <path d="M36 24 q8 44 -4 58" fill="none" stroke="#4a6fa5" strokeWidth="15" strokeLinecap="round" />
        {/* 深色裤 */}
        <path d="M-30 108 q-4 42 2 64 q16 6 30 0 q-2 -34 2 -60 Z" fill="#2f3540" stroke="#54657a" strokeWidth="1" />
        <path d="M0 110 q4 38 8 58 q16 4 26 -4 q-6 -30 -8 -54 Z" fill="#353b47" stroke="#54657a" strokeWidth="1" />
        {/* 鞋 */}
        <path d="M-34 172 q-4 12 6 14 q14 4 24 -2 q4 -8 -2 -12 q-14 4 -28 0 Z" fill="#2e3238" />
        <path d="M2 170 q-2 12 8 14 q16 2 22 -4 q2 -10 -6 -12 q-12 4 -24 2 Z" fill="#2e3238" />
        {/* 手 */}
        <circle cx="-36" cy="82" r="9" fill={skin} stroke={sketch} strokeWidth="1" />
        <circle cx="36" cy="84" r="9" fill={skin} stroke={sketch} strokeWidth="1" />
      </g>
    </g>
  );
};

// 拍立得 AI 案例档案：三张卡片
export const Polaroid = ({pop, tag, opacity = 1}: {pop: number[]; tag: number; opacity?: number}) => {
  const xs = [92, 358, 624];
  const cardW = 236;
  const cardH = 340;
  const cardY = 118;
  return (
    <g opacity={opacity}>
      {/* 顶部标签 AI 案例档案 */}
      <g transform={`translate(378 44) scale(${0.9 + 0.1 * tag})`} opacity={tag}>
        <rect x="0" y="0" width="204" height="40" rx="2" fill="#f3ecd9" filter="url(#paper-shadow)" />
        <rect x="0" y="0" width="204" height="40" rx="2" fill="none" stroke="#e2d6bd" strokeWidth=".8" />
        <Label x={102} y={30} size={26} fill="#2a2622" weight={800} anchor="middle" letterSpacing={1}>
          AI 案例档案
        </Label>
        <Pin x={120} y={2} r={6} />
      </g>

      {PEOPLE.map((p, i) => {
        const s = 0.86 + 0.14 * pop[i];
        const rot = [-4, 1.5, 4][i];
        return (
          <PolaroidCard key={i} x={xs[i]} y={cardY} w={cardW} h={cardH} rotate={rot} tab={p.tab} caption={p.caption} opacity={pop[i]} scale={s}>
            <g transform={`translate(${xs[i] + cardW / 2} ${cardY + 150}) scale(0.82)`}>
              <Portrait variant={i as 0 | 1 | 2} />
            </g>
          </PolaroidCard>
        );
      })}
    </g>
  );
};
