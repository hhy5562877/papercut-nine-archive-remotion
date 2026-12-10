import React, {useEffect, useState} from 'react';
import {AbsoluteFill, cancelRender, continueRender, delayRender, useCurrentFrame} from 'remotion';
import {Bulletin} from './components/Bulletin';
import {Chart} from './components/Chart';
import {CorkBg, CorkDefs} from './components/Drawing';
import {DarkInsert} from './components/DarkInsert';
import {Polaroid} from './components/Polaroid';
import {cameraAt, stateAt} from './timeline';

export const Film = () => {
  const frame = useCurrentFrame();
  const s = stateAt(frame);
  const camera = cameraAt(frame);
  const [fontHandle] = useState(() => delayRender('等待本地无衬线字体'));
  useEffect(() => {
    document.fonts
      .load('20px Heiti')
      .then(() => continueRender(fontHandle))
      .catch(cancelRender);
  }, [fontHandle]);

  const darkFade = s.dark;
  return (
    <AbsoluteFill style={{backgroundColor: '#9a6b43'}}>
      <svg width="960" height="540" viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" style={{fontFamily: 'Heiti, sans-serif'}}>
        <CorkDefs />
        <g transform={`translate(${camera.x} ${camera.y}) scale(${camera.zoom})`}>
          <CorkBg />

          {/* 软木板·九宫便签档案 */}
          <g opacity={s.boardOpacity}>
            <Bulletin notePop={s.notePop} />
          </g>

          {/* 米色哑铃结构柱状图 */}
          <g opacity={s.chartOpacity}>
            <Chart card={s.chartCard} barGrow={s.barGrow} chartTag={s.chartTag} labelBase={s.labelBase} labelPlus={s.labelPlus} underlineLow={s.underlineLow} underlineHigh={s.underlineHigh} />
          </g>

          {/* 拍立得 AI 案例档案 */}
          <g opacity={s.polaroidOpacity}>
            <Polaroid pop={s.polaroidPop} tag={s.endingTag} />
          </g>
        </g>

        {/* 暗绿口播插叙卡 */}
        {darkFade > 0 && <DarkInsert caption={s.darkCaption} opacity={darkFade} />}

        <rect width="960" height="540" fill="url(#cork-vignette)" pointerEvents="none" opacity=".0" />
      </svg>
    </AbsoluteFill>
  );
};
