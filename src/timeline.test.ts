import {test} from 'node:test';
import assert from 'node:assert/strict';
import {BARS, FRAMES, NOTES, PEOPLE, cameraAt, stateAt} from './timeline.ts';

test('数据表条数与画面一致', () => {
  assert.equal(NOTES.length, 9);
  assert.equal(BARS.length, 5);
  assert.equal(PEOPLE.length, 3);
});

test('整段一千零六十八帧均有合法的画面和镜头状态', () => {
  for (let f = 0; f < FRAMES; f++) {
    const s = stateAt(f);
    const c = cameraAt(f);
    [s.t, s.dark, s.boardOpacity, s.chartOpacity, s.polaroidOpacity, s.chartCard, c.x, c.y, c.zoom].forEach((n) => assert.ok(Number.isFinite(n)));
    assert.ok(s.dark >= 0 && s.dark <= 1);
    assert.ok(s.boardOpacity >= 0 && s.boardOpacity <= 1);
    assert.ok(s.chartOpacity >= 0 && s.chartOpacity <= 1);
    assert.ok(s.polaroidOpacity >= 0 && s.polaroidOpacity <= 1);
    assert.ok(c.zoom >= 1 && c.zoom <= 1.15);
    s.notePop.forEach((p) => assert.ok(p >= 0 && p <= 1));
    s.barGrow.forEach((p) => assert.ok(p >= 0 && p <= 1));
    s.polaroidPop.forEach((p) => assert.ok(p >= 0 && p <= 1));
  }
});

test('逆序跳转与顺序播放逐帧相同', () => {
  const forward = Array.from({length: FRAMES}, (_, f) => JSON.stringify([stateAt(f), cameraAt(f)]));
  for (let f = FRAMES - 1; f >= 0; f--) assert.equal(JSON.stringify([stateAt(f), cameraAt(f)]), forward[f]);
});

test('便签、柱状图、拍立得在各自阶段末位稳定', () => {
  assert.equal(stateAt(300).notePop.every((p) => p === 1), true);
  assert.equal(stateAt(800).barGrow.every((p) => p === 1), true);
  assert.equal(stateAt(1067).polaroidPop.every((p) => p === 1), true);
  assert.equal(stateAt(1067).dark, 0);
});
