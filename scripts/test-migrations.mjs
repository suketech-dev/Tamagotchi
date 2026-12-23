import assert from 'node:assert/strict';

const SAVE_VERSION = 4;
const ALL_POKEMON = ['bulbasaur', 'ivysaur', 'venusaur', 'pikachu', 'eevee', 'charizard'];

function migrateSave(parsed) {
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('INVALID_SAVE');
  }
  const MIGRATIONS = {
    1: (d) => ({
      ...d,
      sfxVolume: typeof d.sfxVolume === 'number' ? Math.max(0, Math.min(1, d.sfxVolume)) : 0.8,
      hallOfFame: Array.isArray(d.hallOfFame) ? d.hallOfFame : []
    }),
    2: (d) => ({
      ...d,
      isShiny: Boolean(d.isShiny),
      shinyCollection: Array.isArray(d.shinyCollection) ? d.shinyCollection : []
    }),
    3: (d) => ({
      ...d,
      daily: (d.daily && typeof d.daily === 'object') ? d.daily : null
    })
  };
  let working = { ...parsed };
  let sv = Math.floor(Number(working.saveVersion || 1));
  if (sv > SAVE_VERSION) throw new Error('NEWER_SAVE_VERSION');
  while (sv < SAVE_VERSION) {
    if (MIGRATIONS[sv]) working = MIGRATIONS[sv](working);
    sv += 1;
    working.saveVersion = sv;
  }
  return {
    ...working,
    saveVersion: SAVE_VERSION,
    sfxVolume: typeof working.sfxVolume === 'number' ? Math.max(0, Math.min(1, working.sfxVolume)) : 0.8,
    hallOfFame: Array.isArray(working.hallOfFame) ? working.hallOfFame.slice(0, 20) : [],
    isShiny: Boolean(working.isShiny),
    shinyCollection: Array.isArray(working.shinyCollection)
      ? working.shinyCollection.filter((k) => ALL_POKEMON.includes(k))
      : [],
    daily: (working.daily && typeof working.daily === 'object' && working.daily.dateKey) ? working.daily : null
  };
}

function compareVersions(a, b) {
  const pa = String(a || '0').split('.').map((n) => parseInt(n, 10) || 0);
  const pb = String(b || '0').split('.').map((n) => parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i++) {
    const da = pa[i] || 0;
    const db = pb[i] || 0;
    if (da > db) return 1;
    if (da < db) return -1;
  }
  return 0;
}

function evalForceUpdate(appVer, data) {
  const remoteVer = data.version || '';
  const minVer = data.minVersion || '';
  const isNewer = Boolean(remoteVer && compareVersions(remoteVer, appVer) > 0);
  const belowMin = Boolean(minVer && compareVersions(appVer, minVer) < 0);
  const forceRequired = (isNewer && data.forceUpdate === true) || belowMin;
  return { showModal: isNewer || belowMin, forceRequired };
}

const m1 = migrateSave({ name: 'Mochi', stage: 'pikachu', hunger: 75 });
assert.equal(m1.saveVersion, 4);
assert.equal(m1.sfxVolume, 0.8);
assert.deepEqual(m1.hallOfFame, []);
assert.equal(m1.isShiny, false);
assert.deepEqual(m1.shinyCollection, []);
assert.equal(m1.daily, null);

const m2 = migrateSave({ saveVersion: 2, sfxVolume: 0.4, hallOfFame: [{ name: 'Pika', stage: 'pikachu' }] });
assert.equal(m2.saveVersion, 4);
assert.equal(m2.sfxVolume, 0.4);
assert.equal(m2.hallOfFame.length, 1);

const m3 = migrateSave({ saveVersion: 3, isShiny: true, shinyCollection: ['pikachu', 'fakeMon'] });
assert.equal(m3.isShiny, true);
assert.deepEqual(m3.shinyCollection, ['pikachu']);

assert.throws(() => migrateSave({ saveVersion: 99 }), /NEWER_SAVE_VERSION/);
assert.throws(() => migrateSave(null), /INVALID_SAVE/);
assert.throws(() => migrateSave([]), /INVALID_SAVE/);

assert.deepEqual(evalForceUpdate('2.0.0', { version: '2.0.0', minVersion: '1.0.0', forceUpdate: false }), { showModal: false, forceRequired: false });
assert.deepEqual(evalForceUpdate('1.9.0', { version: '2.0.0', minVersion: '1.0.0', forceUpdate: false }), { showModal: true, forceRequired: false });
assert.deepEqual(evalForceUpdate('1.9.0', { version: '2.0.0', minVersion: '1.0.0', forceUpdate: true }), { showModal: true, forceRequired: true });
assert.deepEqual(evalForceUpdate('1.2.0', { version: '2.0.0', minVersion: '1.9.0', forceUpdate: false }), { showModal: true, forceRequired: true });

console.log('Migration & Force Update tests: ALL PASSED (10 assertions)');
