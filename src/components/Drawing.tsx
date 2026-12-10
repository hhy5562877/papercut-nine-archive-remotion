import React, {useId} from 'react';
import {seed} from '../timeline';

// 配色
export const CORK = '#9a6b43';
export const CORK_DARK = '#7c5233';
export const NOTE = '#f3ecd9';
export const NOTE_ALT = '#f7efd8';
export const RED = '#b0342c';
export const TAG_RED = '#c0392b';
export const INK = '#2a2622';
export const CARD = '#f0e7cf';
export const GOLD = '#e0a83e';
export const GOLD_SOFT = '#d8b978';

// 软木板颗粒纹理
export const CorkDefs = () => (
  <defs>
    <pattern id="cork-grain" width="140" height="140" patternUnits="userSpaceOnUse">
      {Array.from({length: 900}, (_, i) => (
        <circle key={i} cx={seed(i + 300) * 140} cy={seed(i + 460) * 140} r={0.35 + seed(i + 620) * 0.9} fill={i % 3 ? '#6b4425' : '#c49a6d'} opacity={0.3 + seed(i) * 0.35} />
      ))}
      {Array.from({length: 90}, (_, i) => (
        <circle key={'p' + i} cx={seed(i + 900) * 140} cy={seed(i + 1100) * 140} r={1.2 + seed(i + 1300) * 1.8} fill="#7c5233" opacity={0.2 + seed(i + 1500) * 0.18} />
      ))}
      {Array.from({length: 60}, (_, i) => (
        <circle key={'l' + i} cx={seed(i + 2100) * 140} cy={seed(i + 2300) * 140} r={0.8 + seed(i + 2500) * 1.2} fill="#cdaa7c" opacity={0.25} />
      ))}
    </pattern>
    <radialGradient id="cork-vignette" cx=".5" cy=".42" r=".75">
      <stop offset="0" stopColor="#000" stopOpacity="0" />
      <stop offset="1" stopColor="#000" stopOpacity=".38" />
    </radialGradient>
    <filter id="soft-shadow">
      <feDropShadow dx="2" dy="4" stdDeviation="3.2" floodColor="#3a2410" floodOpacity=".45" />
    </filter>
    <filter id="paper-shadow">
      <feDropShadow dx="1" dy="3" stdDeviation="2.4" floodColor="#3a2410" floodOpacity=".5" />
    </filter>
    <filter id="glow">
      <feGaussianBlur stdDeviation="9" />
    </filter>
  </defs>
);

export const CorkBg = () => (
  <>
    <rect width="960" height="540" fill={CORK} />
    <rect width="960" height="540" fill="url(#cork-grain)" />
    <rect width="960" height="540" fill="url(#cork-vignette)" />
  </>
);

// 红色圆头图钉
export const Pin = ({x, y, r = 7}: {x: number; y: number; r?: number}) => (
  <g>
    <ellipse cx={x + 1.6} cy={y + 2.6} rx={r * 0.9} ry={r * 0.5} fill="#3a1a12" opacity=".35" />
    <circle cx={x} cy={y} r={r} fill="#a8231b" />
    <circle cx={x} cy={y} r={r} fill="none" stroke="#6f1a13" strokeWidth=".8" />
    <circle cx={x - r * 0.33} cy={y - r * 0.33} r={r * 0.42} fill="#e46a5a" opacity=".85" />
    <circle cx={x - r * 0.12} cy={y - r * 0.45} r={r * 0.2} fill="#fff" opacity=".7" />
  </g>
);

export const Label = ({
  x,
  y,
  size = 14,
  fill = INK,
  weight = 400,
  anchor = 'start',
  letterSpacing,
  children,
  rest,
}: {
  x: number;
  y: number;
  size?: number;
  fill?: string;
  weight?: number;
  anchor?: 'start' | 'middle' | 'end';
  letterSpacing?: number;
  children: React.ReactNode;
  rest?: React.SVGTextElementAttributes<SVGTextElement>;
}) => (
  <text x={x} y={y} fill={fill} fontSize={size} fontWeight={weight} textAnchor={anchor} letterSpacing={letterSpacing} style={{fontFamily: 'Heiti, sans-serif'}} {...rest}>
    {children}
  </text>
);

// 便签：米白纸片 + 红色小图钉 + 小类红字 + 标题 + 分隔线 + 数据 + 右上勾选方框
export const Note = ({
  x,
  y,
  w,
  h,
  rotate,
  tag,
  title,
  data,
  opacity,
  scale,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  rotate: number;
  tag: string;
  title: string;
  data: string;
  opacity: number;
  scale: number;
}) => {
  const cx = x + w / 2;
  return (
    <g transform={`translate(${cx} ${y + 20}) scale(${scale}) translate(${-cx} ${-(y + 20)})`} opacity={opacity}>
      <g transform={`rotate(${rotate} ${x + w / 2} ${y + h / 2})`}>
        <rect x={x} y={y} width={w} height={h} rx="2.5" fill={NOTE} filter="url(#paper-shadow)" />
        <rect x={x} y={y} width={w} height={h} rx="2.5" fill="none" stroke="#e2d6bd" strokeWidth=".8" />
        <Label x={x + 14} y={y + 22} size={13} fill={TAG_RED} weight={700}>
          {tag}
        </Label>
        <Label x={x + 14} y={y + 46} size={23} fill={INK} weight={800} letterSpacing={0.5}>
          {title}
        </Label>
        <path d={`M${x + 13} ${y + 60} H${x + w - 13}`} stroke="#c9bc9f" strokeWidth="1" />
        <Label x={x + 14} y={y + 82} size={16} fill={INK} weight={500} rest={{letterSpacing: 0.3}}>
          {data}
        </Label>
        <rect x={x + w - 30} y={y + 12} width="15" height="15" rx="2" fill="none" stroke={TAG_RED} strokeWidth="1.4" />
        <path d={`M${x + w - 26.5} ${y + 19.5} l3 3.5 6 -7`} fill="none" stroke={TAG_RED} strokeWidth="1.6" strokeLinecap="round" />
        <Pin x={x + w / 2} y={y + 2} r={4.5} />
      </g>
      <Pin x={cx} y={y} r={6} />
    </g>
  );
};

// 素材归档占位信封纸袋
export const Envelope = ({x, y, w, h, rotate}: {x: number; y: number; w: number; h: number; rotate: number}) => (
  <g transform={`rotate(${rotate} ${x + w / 2} ${y + h / 2})`} opacity=".92">
    <path
      d={`M${x} ${y + 18} L${x + w * 0.32} ${y} L${x + w * 0.68} ${y} L${x + w} ${y + 18} V${y + h} H${x} Z`}
      fill="#cbb17f"
      filter="url(#paper-shadow)"
    />
    <rect x={x + 12} y={y + 34} width={w - 24} height="48" fill="none" stroke="#a98c56" strokeWidth="1" />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${x + 20} ${y + 46 + i * 12} H${x + w - 60 + i * 10}`} stroke="#a98c56" strokeWidth="1" />
    ))}
  </g>
);

// 拍立得：白色相纸边框 + 浅色相片区 + 人像 + 底部标题条
export const Polaroid = ({
  x,
  y,
  w,
  h,
  rotate,
  tab,
  caption,
  opacity,
  scale,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  rotate: number;
  tab: string;
  caption: string;
  opacity: number;
  scale: number;
  children?: React.ReactNode;
}) => (
  <g transform={`translate(${x + w / 2} ${y + h / 2}) scale(${scale}) translate(${-(x + w / 2)} ${-(y + h / 2)})`} opacity={opacity}>
    <g transform={`rotate(${rotate} ${x + w / 2} ${y + h / 2})`}>
      <rect x={x} y={y} width={w} height={h} rx="3" fill="#f6f1e4" filter="url(#paper-shadow)" />
      <rect x={x + 10} y={y + 10} width={w - 20} height={h - 58} fill="#cfd8cf" />
      {children}
      <Pin x={x + w / 2} y={y + 3} r={4.5} />
      <rect x={x - 8} y={y + 6} width="118" height="24" rx="2" fill="#efe6ce" filter="url(#paper-shadow)" />
      <Label x={x + 4} y={y + 24} size={15} fill={INK} weight={700}>
        {tab}
      </Label>
      <Label x={x + w / 2} y={y + h - 16} size={20} fill={INK} weight={800} anchor="middle" letterSpacing={0.5}>
        {caption}
      </Label>
    </g>
  </g>
);

// 内缩线框口播卡
export const FrameLine = ({opacity = 1}: {opacity?: number}) => (
  <g opacity={opacity}>
    <rect x="115" y="64" width="730" height="414" fill="none" stroke="#6f7f78" strokeWidth="1.2" opacity=".55" />
  </g>
);
