import React from 'react';
import {BARS, seed} from '../timeline';
import {Label, Pin} from './Drawing';

// 图表区几何
const PLOT_X = 150;
const PLOT_Y = 132;
const PLOT_W = 662;
const PLOT_H = 268;
const BAR_W = 74;

// 米色哑铃结构柱状图
export const Chart = ({
  card,
  barGrow,
  chartTag,
  labelBase,
  labelPlus,
  underlineLow,
  underlineHigh,
  opacity = 1,
}: {
  card: number;
  barGrow: number[];
  chartTag: number;
  labelBase: number;
  labelPlus: number;
  underlineLow: number;
  underlineHigh: number;
  opacity?: number;
}) => {
  const cardW = PLOT_W + 84;
  const cardH = PLOT_H + 118;
  const cardX = PLOT_X - 42;
  const cardY = 44;
  const slots = BARS.length;
  const gap = (PLOT_W - slots * BAR_W) / (slots - 1);
  return (
    <g opacity={opacity}>
      {/* 米色卡纸 + 撕纸右边缘 */}
      <g opacity={card}>
        <rect x={cardX} y={cardY} width={cardW} height={cardH} rx="3" fill="#f0e7d2" filter="url(#paper-shadow)" />
        {/* 右边缘撕纸锯齿：卡片色小圆点探出右边界 */}
        {Array.from({length: 13}, (_, i) => (
          <circle key={`tear${i}`} cx={cardX + cardW - 1} cy={cardY + 16 + i * 23} r={6 + seed(i + 7200) * 3} fill="#ede2c8" />
        ))}
        {/* 横线网格 */}
        {Array.from({length: 4}, (_, i) => (
          <path key={i} d={`M${cardX + 26} ${PLOT_Y + 30 + i * 60} H${PLOT_X + PLOT_W}`} stroke="#d9ccb0" strokeWidth="1" opacity=".55" />
        ))}
      </g>

      {/* 顶部标题标签 哑铃结构 */}
      <g transform={`translate(${400 + (1 - chartTag) * -30} 30)`} opacity={chartTag}>
        <rect x="0" y="0" width="164" height="40" rx="2" fill="#f3ecd9" filter="url(#paper-shadow)" />
        <rect x="0" y="0" width="164" height="40" rx="2" fill="none" stroke="#e2d6bd" strokeWidth=".8" />
        <Label x={82} y={29} size={27} fill="#2a2622" weight={800} anchor="middle" letterSpacing={1}>
          哑铃结构
        </Label>
        <Pin x={92} y={2} r={6} />
      </g>

      <Label x={480} y={98} size={18} fill="#3c342a" weight={600} anchor="middle" letterSpacing={1}>
        月收入自述
      </Label>

      {/* 坐标轴 */}
      <path d={`M${PLOT_X} ${PLOT_Y + PLOT_H} H${PLOT_X + PLOT_W}`} stroke="#4a4034" strokeWidth="1.6" />
      <path d={`M${PLOT_X} ${PLOT_Y} V${PLOT_Y + PLOT_H}`} stroke="#4a4034" strokeWidth="1.6" />

      {/* 柱子 */}
      {BARS.map((b, i) => {
        const g = barGrow[i];
        const cx = PLOT_X + BAR_W / 2 + i * (BAR_W + gap);
        const baseY = PLOT_Y + PLOT_H;
        const fullH = b.h * PLOT_H;
        const h = fullH * g;
        return (
          <g key={i}>
            <rect x={cx - BAR_W / 2} y={baseY - h} width={BAR_W} height={h} fill={i === 0 || i === 1 ? '#e3ab4a' : '#dbbd7e'} />
            <rect x={cx - BAR_W / 2} y={baseY - h} width={BAR_W} height={h} fill="none" stroke="#c9a35a" strokeWidth=".8" opacity=".6" />
            <Label x={cx} y={baseY + 26} size={15} fill="#2a2622" weight={600} anchor="middle">
              {b.label}
            </Label>
          </g>
        );
      })}

      {/* 红色下划线：≤1千 / 1万–3万 / ≥3万 */}
      {[
        {i: 0, p: underlineLow},
        {i: 3, p: underlineHigh},
        {i: 4, p: underlineHigh},
      ].map(({i, p}) => {
        const cx = PLOT_X + BAR_W / 2 + i * (BAR_W + gap);
        const len = BAR_W - 4;
        return <path key={i} d={`M${cx - len / 2} ${PLOT_Y + PLOT_H + 40} H${cx + len / 2}`} stroke="#b0342c" strokeWidth="2.4" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - p} />;
      })}

      {/* 基线便签 897 元·基线 */}
      <g transform={`translate(${-150 + labelBase * 150} ${180 + (1 - labelBase) * -10}) rotate(-4)`} opacity={labelBase}>
        <rect x="0" y="0" width="182" height="46" rx="2" fill="#f5eedb" filter="url(#paper-shadow)" />
        <rect x="0" y="0" width="182" height="46" rx="2" fill="none" stroke="#e2d6bd" strokeWidth=".8" />
        <Label x={91} y={31} size={24} fill="#b0342c" weight={800} anchor="middle" letterSpacing={0.5}>
          897 元·基线
        </Label>
        <Pin x={48} y={0} r={6} />
      </g>

      {/* 月入 1 万+ 便签 */}
      <g transform={`translate(${560 + (1 - labelPlus) * 160} ${112}) rotate(3)`} opacity={labelPlus}>
        <rect x="0" y="0" width="154" height="44" rx="2" fill="#f5eedb" filter="url(#paper-shadow)" />
        <rect x="0" y="0" width="154" height="44" rx="2" fill="none" stroke="#e2d6bd" strokeWidth=".8" />
        <Label x={77} y={30} size={23} fill="#b0342c" weight={800} anchor="middle">
          月入 1 万+
        </Label>
        <Pin x={44} y={0} r={6} />
      </g>
    </g>
  );
};
