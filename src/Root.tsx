import {Composition} from 'remotion';
import {Film} from './Film';
import {FPS, FRAMES, HEIGHT, WIDTH} from './timeline';

export const Root = () => (
  <Composition id="PapercutNineArchive" component={Film} width={WIDTH} height={HEIGHT} fps={FPS} durationInFrames={FRAMES} defaultProps={{}} />
);
