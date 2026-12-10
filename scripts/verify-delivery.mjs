import {spawnSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import {FPS, FRAMES, HEIGHT, WIDTH} from '../src/timeline.ts';

const file = 'delivery/papercut-nine-archive.mp4';
const ffmpeg = process.env.FFMPEG || 'ffmpeg';

if (!existsSync(file)) {
  console.error(`未找到成片 ${file}，请先运行 npm run render`);
  process.exit(1);
}

// 读取元数据（ffmpeg 不带 ffprobe，用 -i 的 stderr 解析）
const probe = spawnSync(ffmpeg, ['-i', file], {encoding: 'utf8'});
const info = `${probe.stderr}${probe.stdout}`;
const match = info.match(/Video:.*?(\d{2,5})x(\d{2,5})/);
const durMatch = info.match(/Duration: (\d{2}):(\d{2}):(\d{2}\.\d{2})/);
const fpsMatch = info.match(/(\d+(?:\.\d+)?) fps/);

if (!match) {
  console.error('无法解析视频尺寸');
  process.exit(1);
}
const w = Number(match[1]);
const h = Number(match[2]);
let fail = false;
const check = (name, actual, expected) => {
  const ok = actual === expected;
  console.log(`${ok ? '✓' : '✗'} ${name}: ${actual}（期望 ${expected}）`);
  if (!ok) fail = true;
};

check('宽度', w, WIDTH);
check('高度', h, HEIGHT);
if (durMatch) {
  const seconds = Number(durMatch[1]) * 3600 + Number(durMatch[2]) * 60 + Number(durMatch[3]);
  const expected = FRAMES / FPS;
  check('时长(秒)', Number(seconds.toFixed(2)), Number(expected.toFixed(2)));
}
if (fpsMatch) check('帧率', Number(fpsMatch[1]), FPS);

// 完整解码，确保没有损坏帧
console.log('解码整段成片…');
const decode = spawnSync(ffmpeg, ['-v', 'error', '-i', file, '-f', 'null', '-'], {encoding: 'utf8'});
if (decode.status !== 0) {
  console.error('解码失败：', decode.stderr);
  fail = true;
} else {
  console.log('✓ 整段解码通过');
}

if (fail) process.exit(1);
console.log('全部检查通过');
