// KEYWARDEN simulation — three exact laws, no dice, no hit%.
// Law 1 LOAD: an arch bears the sum of the weights standing on its
//   span. Over its printed limit, it cracks and drops its full height.
// Law 2 KEYSTONE: pulling the gold keystone drops the span exactly
//   1 level, controlled. Collapse damage = 3 x height + rubble.
// Law 3 HEIGHT: a shot gains +3 per level down and sees over lower
//   tiles. Fallen rubble becomes height-1 cover for the next plan.
// Every number on the cover comes from pricedOptions() below.

const COVER = {
  map: 61, turn: 8,
  arch: { load: 6, limit: 8, height: 2 },
  boss: { name: 'Mother Arch', hp: 58, stomp: 3, ram: 11 },
  bram: { name: 'Bram', hp: 14, weight: 3 },
  osk: { name: 'Osk', hp: 18 },
  wren: { name: 'Wren', hp: 16, shotBase: 6 },
};

function archLoadAfterStomp() {
  return COVER.arch.load + COVER.boss.stomp; // 6 + 3 = 9
}

function collapseDamage(height, rubble) {
  return 3 * height + rubble;
}

function wrenShot() {
  // Wren stands on the span, height 2: 6 + 3 x 2 = 12.
  return COVER.wren.shotBase + 3 * COVER.arch.height;
}

function blindEndTurn() {
  const load = archLoadAfterStomp(); // 9 > limit 8: uncontrolled drop 2
  const damage = collapseDamage(COVER.arch.height, 8); // 3x2 + 8 = 14
  return {
    load, limit: COVER.arch.limit, damage,
    bramHp: COVER.bram.hp - damage, // 14 - 14 = 0, dead
    bossHp: COVER.boss.hp,
  };
}

function pricedOptions() {
  const load = archLoadAfterStomp(); // 9
  const braceLimit = COVER.arch.limit + 4; // 12
  const pullBramDamage = collapseDamage(1, 3); // 3x1 + 3 = 6
  const pullBossDamage = collapseDamage(2, 12); // 3x2 + 12 = 18
  const shiftLoad = load - COVER.bram.weight; // 9 - 3 = 6
  return [
    {
      verb: 'BRACE',
      line: 'Osk braces: limit 8+4=12, load 9/12',
      result: 'Bram safe at 14 HP, arch holds',
      price: 'price: Osk strain 9, 18->9, pinned a turn',
      bramHp: COVER.bram.hp, bossHp: COVER.boss.hp, oskHp: COVER.osk.hp - 9,
    },
    {
      verb: 'PULL KEYSTONE',
      line: 'controlled drop 1: Bram 3x1+3=6, 14->8',
      result: 'Mother Arch 58->40 (-18 = 3x2+12 slab)',
      price: 'price: span gone, Wren shot 12->6',
      bramHp: COVER.bram.hp - pullBramDamage,
      bossHp: COVER.boss.hp - pullBossDamage, oskHp: COVER.osk.hp,
    },
    {
      verb: 'SHIFT WEIGHT',
      line: 'Wren drags Bram off: load 9-3=6/8',
      result: 'Bram safe this turn, arch stands',
      price: 'price: ram lane -11 next (14->3), Wren spent',
      bramHp: COVER.bram.hp, bossHp: COVER.boss.hp, oskHp: COVER.osk.hp,
    },
  ];
}

function resolveOption(index) {
  const option = pricedOptions()[index];
  return {
    verb: option.verb, bramHp: option.bramHp,
    bossHp: option.bossHp, oskHp: option.oskHp,
  };
}

if (typeof module !== 'undefined') {
  module.exports = { COVER, blindEndTurn, pricedOptions, resolveOption, wrenShot };
}
