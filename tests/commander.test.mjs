import test from 'node:test';
import assert from 'node:assert/strict';
import catalog from '../src/data/catalog.json' with { type: 'json' };
import { createBuild, defaultScene } from '../src/model.mjs';
import { isCommanding, openingBranches } from '../src/opening.mjs';
import { damageFor, previewDamage, simulateTurn, speedOf } from '../src/engine.mjs';

function build(id, move) {
  return { ...createBuild(catalog, id), moves: [move, '', '', ''] };
}

function pair(fish = 'tatsugiri', move = 'orderup') {
  const scene = defaultScene(catalog);
  scene.mode = 'double';
  scene.actors = [build('dondozo', move), build(fish, ''), build('pikachu', 'thunderbolt'), build('eevee', '')];
  scene.actors[3].present = false;
  return scene;
}

test('Commander automatically boosts five battle stats on either side without modifying saves', () => {
  const scene = pair();
  scene.actors = [scene.actors[0], scene.actors[1], build('dondozo', 'orderup'), build('tatsugiridroopy', '')];
  scene.actors[0].boosts.atk = 5;
  scene.actors[0].protected = true;
  const saved = structuredClone(scene);
  const entry = openingBranches(scene, catalog)[0];
  assert.deepEqual(entry.scene.actors[0].boosts, { hp: 0, atk: 6, def: 2, spa: 2, spd: 2, spe: 2, evasion: 0 });
  assert.deepEqual(entry.scene.actors[2].boosts, { hp: 0, atk: 2, def: 2, spa: 2, spd: 2, spe: 2, evasion: 0 });
  assert.ok(isCommanding(entry.scene, 1) && isCommanding(entry.scene, 3));
  assert.equal(speedOf(entry.scene.actors[2], entry.scene, catalog, 2), 2 * speedOf(scene.actors[2], scene, catalog, 2));
  assert.deepEqual(scene, saved);
});

test('Commander requires a living same-side Dondozo, doubles and the correct ability', () => {
  const run = (alter) => {
    const scene = pair();
    alter(scene);
    const entry = openingBranches(scene, catalog)[0];
    assert.equal(entry.scene.actors[0].boosts.atk, 0);
    assert.ok(entry.scene.actors.every(actor => !actor.commanding));
  };
  run((scene) => { scene.mode = 'single'; });
  run((scene) => { scene.actors[1].ability = 'Storm Drain'; });
  run((scene) => { scene.actors[1] = build('tatsugiricurlymega', ''); });
  run((scene) => { scene.actors[1].present = false; });
  run((scene) => { [scene.actors[1], scene.actors[2]] = [scene.actors[2], scene.actors[1]]; });
  run((scene) => { scene.actors[1].hp = 1; scene.field.attacker.isSR = true; });
  run((scene) => { scene.actors[0].hp = 0; });
});

test('Swallowed Tatsugiri skips its action, dodges direct and spread attacks, and still takes residual damage', () => {
  const scene = pair('tatsugiri', 'protect');
  scene.actors[1].status = 'psn';
  scene.actors[2].target = 1;
  const turn = simulateTurn(scene, catalog);
  assert.equal(turn.error, undefined);
  assert.ok(!turn.timeline.some(row => row.actor === 1));
  assert.equal(turn.afterAction[1].max, 100);
  assert.ok(turn.afterEnd[1].max < 100);
  const direct = previewDamage(scene.actors[2], scene.actors[1], 'thunderbolt', scene, catalog);
  assert.equal(direct.max, 0);

  scene.actors[2] = build('garchomp', 'rockslide');
  scene.actors[0].moves = ['waterfall', '', '', ''];
  const spread = previewDamage(scene.actors[2], scene.actors[0], 'rockslide', scene, catalog);
  assert.equal(spread.spread, true);
  const boosted = openingBranches(scene, catalog)[0].scene;
  boosted.actors[1].present = false;
  const single = damageFor(boosted.actors[2], boosted.actors[0], 'rockslide', boosted, catalog);
  assert.ok(spread.max < single.max);
  const spreadTurn = simulateTurn(scene, catalog);
  assert.equal(spreadTurn.error, undefined);
  assert.equal(spreadTurn.afterAction[1].min, 100);
});

test('Order Up raises the stat for each Tatsugiri form and respects Protect', () => {
  const formes = [['tatsugiri', '攻击'], ['tatsugiridroopy', '防御'], ['tatsugiristretchy', '速度']];
  for (const [form, stat] of formes) {
    const scene = pair(form);
    const result = simulateTurn(scene, catalog);
    assert.equal(result.error, undefined);
    assert.ok(result.timeline.some(row => row.notes.some(note => note.includes(`上菜：${stat} +1`))));
    scene.actors[2].moves = ['protect', '', '', ''];
    const protectedResult = simulateTurn(scene, catalog);
    assert.equal(protectedResult.error, undefined);
    assert.ok(protectedResult.timeline.every(row => row.notes.every(note => !note.includes('上菜：'))));
  }
});
