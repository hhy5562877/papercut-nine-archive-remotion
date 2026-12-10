import React, {useId} from 'react';
import {clamp, seed} from '../timeline';

// 线描插画：短发女性坐着用笔记本，暖色毛衣、浅卡其裤、白鞋，闭眼微笑
const Woman = () => {
  const id = useId().replace(/:/g, '');
  return (
    <g transform="translate(0 0)">
      <defs>
        <radialGradient id={id} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#efe9d2" stopOpacity=".55" />
          <stop offset=".7" stopColor="#efe9d2" stopOpacity=".18" />
          <stop offset="1" stopColor="#efe9d2" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="480" cy="230" rx="132" ry="150" fill={`url(#${id})`} />
      <g style={{filter: 'drop-shadow(0 3px 3px rgba(0,0,0,.35))'}}>
        {/* 短发：贴合的波波头 */}
        <path d="M452 136 Q452 104 484 100 Q516 98 522 134 Q524 156 518 172 Q508 174 506 166 Q512 142 508 124 Q498 112 480 112 Q464 114 460 130 Q458 150 462 168 Q454 170 451 164 Q446 150 452 136 Z" fill="#2b2724" />
        {/* 脸 */}
        <path d="M464 132 q20 -8 32 8 q10 16 2 34 q-8 16 -28 12 q-18 -6 -16 -26 q2 -18 10 -28 Z" fill="#e9c8ae" stroke="#c9b39a" strokeWidth="0.8" />
        {/* 闭眼微笑 */}
        <path d="M472 160 q5 3 9 0 M494 160 q5 3 9 0" fill="none" stroke="#5b4636" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M480 176 q8 5 16 0" fill="none" stroke="#a4534a" strokeWidth="1.4" strokeLinecap="round" />
        {/* 头发覆盖额前 */}
        <path d="M462 132 q14 -10 32 -2 q10 4 14 10 q-14 -6 -30 -4 q-12 2 -16 8 q-2 -6 0 -12 Z" fill="#2f2b28" />
        {/* 毛衣上身 */}
        <path d="M452 214 q20 -12 44 -2 q26 12 30 40 l4 44 q-40 12 -78 2 l-6 -46 q-2 -26 6 -38 Z" fill="#8e4444" stroke="#c8b8a2" strokeWidth="1.1" />
        {/* 毛衣领口 */}
        <path d="M458 214 q22 10 40 2" fill="none" stroke="#c8b8a2" strokeWidth="1" />
        {/* 左臂搭在笔记本 */}
        <path d="M458 250 q-2 30 12 44 q10 10 24 8" fill="none" stroke="#8e4444" strokeWidth="16" strokeLinecap="round" />
        <path d="M458 250 q-2 30 12 44 q10 10 24 8" fill="none" stroke="#c8b8a2" strokeWidth="1.1" />
        {/* 手 */}
        <path d="M492 302 q10 2 14 6" fill="none" stroke="#e9c8ae" strokeWidth="2" />
        {/* 笔记本 */}
        <g transform="rotate(-6 520 292)">
          <path d="M498 268 h56 v46 h-56 Z" fill="#6f7670" stroke="#d8cfbb" strokeWidth="1.2" rx="2" />
          <path d="M504 274 h44 v34 h-44 Z" fill="#8b948c" />
          <path d="M498 314 h56 l10 6 h-56 Z" fill="#5a615b" />
        </g>
        {/* 裤 */}
        <path d="M456 300 q-4 40 2 66 q16 6 30 0 q-2 -34 2 -58 q-16 8 -34 -8 Z" fill="#c2b394" stroke="#c8b8a2" strokeWidth="1.1" />
        <path d="M476 306 q6 34 10 60 q14 4 26 -4 q-6 -30 -8 -54 q-14 6 -28 -2 Z" fill="#cbbd9e" stroke="#c8b8a2" strokeWidth="1.1" />
        {/* 鞋 */}
        <path d="M452 366 q-2 12 6 14 q14 4 24 -2 q4 -8 -2 -12 q-14 4 -28 0 Z" fill="#e6e2d8" stroke="#c8b8a2" strokeWidth="1.1" />
        <path d="M500 362 q-2 12 8 14 q16 2 22 -4 q2 -10 -6 -12 q-12 4 -24 2 Z" fill="#efece4" stroke="#c8b8a2" strokeWidth="1.1" />
      </g>
    </g>
  );
};

export const DarkInsert = ({caption, opacity}: {caption: string; opacity: number}) => {
  const glow = 0.5 + 0.5 * Math.sin(seed(0) * 6.28);
  return (
    <g opacity={opacity}>
      <defs>
        <radialGradient id="dark-bg" cx=".5" cy=".38" r=".85">
          <stop offset="0" stopColor="#223634" />
          <stop offset=".55" stopColor="#1a2b2a" />
          <stop offset="1" stopColor="#101b1a" />
        </radialGradient>
      </defs>
      <rect width="960" height="540" fill="url(#dark-bg)" />
      <rect x="115" y="64" width="730" height="414" fill="none" stroke="#7f8f88" strokeWidth="1.1" opacity=".4" />
      <g opacity=".55 + glow * 0.15">
        <Woman />
      </g>
      <g transform="translate(133 88)">
        <rect x="0" y="-13" width="3" height="13" fill="#8f9c94" opacity=".7" />
        <text x="9" y="0" fill="#eef1e8" fontSize="14" fontWeight={600} letterSpacing={1} style={{fontFamily: 'Heiti, sans-serif'}}>
          口播插叙
        </text>
      </g>
      <text x="480" y="462" fill="#ffffff" fontSize="30" fontWeight={800} textAnchor="middle" letterSpacing={2} style={{fontFamily: 'Heiti, sans-serif', filter: 'drop-shadow(0 2px 6px rgba(0,0,0,.6))'}}>
        {caption}
      </text>
    </g>
  );
};

export {Woman};
