import React from 'react';
import {NOTES} from '../timeline';
import {Envelope, Label, Note} from './Drawing';

// 九宫便签档案：3 列 × 3 行，逐张弹入
export const Bulletin = ({notePop, opacity}: {notePop: number[]; opacity?: number}) => {
  const cols = [72, 372, 672];
  const rows = [118, 268, 418];
  const w = 216;
  const h = 112;
  return (
    <g opacity={opacity ?? 1}>
      {/* 顶部标题标签 */}
      <g transform="translate(64 44)">
        <rect x="0" y="0" width="210" height="36" rx="2" fill="#f3ecd9" filter="url(#paper-shadow)" />
        <rect x="0" y="0" width="210" height="36" rx="2" fill="none" stroke="#e2d6bd" strokeWidth=".8" />
        <Label x={20} y={25} size={18} fill="#2a2622" weight={800}>
          观众群征集
        </Label>
        <circle cx="92" cy="4" r="6" fill="#a8231b" />
        <circle cx="90" cy="2" r="2.2" fill="#e46a5a" opacity=".8" />
      </g>

      {/* 素材归档信封占位（便签入位前可见） */}
      <g>
        <Envelope x={cols[0] - 6} y={rows[0] + 8} w={w + 8} h={h + 30} rotate={-3} />
        <Envelope x={cols[1] - 6} y={rows[0] + 8} w={w + 8} h={h + 30} rotate={2} />
        <Envelope x={cols[2] - 6} y={rows[0] + 8} w={w + 8} h={h + 30} rotate={4} />
      </g>

      {NOTES.map((n, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const p = notePop[i];
        const scale = 0.82 + 0.18 * p;
        const rot = (col === 0 ? -2.5 : col === 1 ? 1.4 : 3.2) + (row - 1) * 0.6;
        return <Note key={i} x={cols[col]} y={rows[row]} w={w} h={h} rotate={rot} tag={n.tag} title={n.title} data={n.data} opacity={p} scale={scale} />;
      })}
    </g>
  );
};
