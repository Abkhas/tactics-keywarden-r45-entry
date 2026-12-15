// KEYWARDEN data — every scale count on the sheet is an array here.
// 7 courts, 84 maps, 21 classes, 126 skills, 63 relics, 15 bosses,
// 25 terrains, 252 stars. Generated deterministically, no network.

const COURTS = ['Keystone Court', 'Brace Yard', 'Spanfall', 'Rubble Garden',
  'Pillar Deep', 'Archmother Gate', 'The Last Span'];
const CLASS_NAMES = ['Mason', 'Bracer', 'Keypuller', 'Shifter', 'Toppler',
  'Climber', 'Shorer', 'Plumbwright', 'Spanrunner', 'Rubblekin', 'Archsinger',
  'Loadbearer', 'Wedgehand', 'Crackreader', 'Stoneherd', 'Buttress',
  'Keykeeper', 'Fallcatcher', 'Weightwatcher', 'Scaffold', 'Vaultwarden'];
const TERRAIN_NAMES = ['span', 'keystone', 'pillar', 'rubble', 'scaffold',
  'buttress', 'arch', 'vault', 'ledge', 'stair', 'ramp', 'crack', 'slab',
  'beam', 'pier', 'lintel', 'corbel', 'abutment', 'springer', 'voussoir',
  'keyway', 'shoring', 'cribbing', 'deadload', 'liveweight'];
const BOSS_NAMES = ['Mother Arch', 'Old Keystone', 'Spanmother', 'Loadking',
  'Crackfather', 'Pillar Saint', 'Rubble Queen', 'Buttress Beast',
  'Vault Horror', 'Lintel Lord', 'Corbel Witch', 'Abutment Ox',
  'Springer Serpent', 'Deadload Giant', 'The Last Keystone'];

function makeList(n, make) {
  const out = [];
  for (let i = 0; i < n; i++) out.push(make(i));
  return out;
}

const DATA = {
  courts: COURTS,
  maps: makeList(84, (i) => ({
    id: i + 1,
    court: COURTS[Math.floor(i / 12)],
    spanHeight: 1 + (i % 4),
    loadLimit: 6 + (i % 9),
    stars: 3,
  })),
  classes: CLASS_NAMES.map((name, i) => ({
    name, weight: 1 + (i % 4), move: 3 + (i % 3), shot: 5 + (i % 6),
  })),
  skills: makeList(126, (i) => ({
    name: CLASS_NAMES[i % 21] + ' art ' + (Math.floor(i / 21) + 1),
    verb: ['BRACE', 'PULL', 'SHIFT', 'SHORE', 'TOPPLE', 'CLIMB'][i % 6],
  })),
  relics: makeList(63, (i) => ({ name: 'relic ' + (i + 1), bonus: 1 + (i % 5) })),
  bosses: BOSS_NAMES.map((name, i) => ({ name, hp: 40 + i * 3, stomp: 2 + (i % 4) })),
  terrains: TERRAIN_NAMES.map((name) => ({ name })),
};
DATA.stars = DATA.maps.reduce((sum, m) => sum + m.stars, 0);

const SCALE_LINE = DATA.courts.length + ' courts · ' + DATA.maps.length +
  ' maps · ' + DATA.classes.length + ' classes · ' + DATA.skills.length +
  ' skills · ' + DATA.relics.length + ' relics · ' + DATA.bosses.length +
  ' bosses · ' + DATA.terrains.length + ' terrains · ' + DATA.stars + ' stars';
