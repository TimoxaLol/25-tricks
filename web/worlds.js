// Registry of painted-diorama worlds for the 25-story batch.
// Each entry builds ONE world; scene.js hides all but the shot's world.
import { G } from './wkit.js';
import { wCamp, wSteppe, wSnow, wTown, wGoldTown, wParis, wLondon, wHarborTown, wCove } from './wset1.js';
import { wPalace, wInterior, wEgypt, wCityGate, wField, wRomanCamp, wRiverNight, wMarket, wDeck } from './wset2.js';
import { wTent, wFridge, wHall, wPress, wBakery, wChurch } from './wset3.js';
import { wCave, wDepot, wDig, wBattlefield, wAlpsPass, wVillage, wCanyon } from './wset4.js';

export const WORLD_DEFS = {
  // 1 sand_rice (desert war camp, day)
  camp_sand:     [wCamp, { top: '#3a6eb8', mid: '#e8a860', bot: '#f6d8a4', flag: '#e6c26a', flag2: '#3a5a9a' }],
  // 2 goat_torches (camp at night, torches)
  camp_night:    [wCamp, { night: true, flag: '#c9483a', flag2: '#3a5a9a', tent: '#9a3e36' }],
  // 3 amy_bock (seaside boarding town)
  seaside:       [wHarborTown, { top: '#2e72c4', mid: '#86c2ee', bot: '#e4f0f4' }],
  // 4 shoemaker_captain (old town square)
  town_europe:   [wTown, { wallA: '#e0c8a0', wallB: '#c8a888', roof: '#a8483a', roof2: '#4a5a7a' }],
  // 5 eiffel_twice (Paris)
  paris:         [wParis, {}],
  // 6 washington_spies (green field with palisade hillfort)
  field_palisade:[wField, { palisade: true, castle: false, well: true }],
  // 7 lost_bag (desert camp at dusk with tents)
  camp_dusk:     [wCamp, { top: '#3a4a8a', mid: '#e88a58', bot: '#f6c890', flag: '#c9483a', flag2: '#3a5a9a', tent: '#a8443a' }],
  // 8 elephant_dummies (steppe, sand-coloured enemy line)
  steppe_day:    [wSteppe, {}],
  // 9 money_machine (interior shop / counting house)
  interior_shop: [wInterior, { mode: 'shop', wall: '#7a5a4a', wall2: '#5e4236', wood: '#6a4528', floor: '#8a5a34', floor2: '#74482a', shelfX: 2.7, shelfW: 3.2, frames: [[-1.1, 3.0, 1.0, 1.2, '#3a5a7a'], [0.6, 3.1, 0.75, 0.9, '#7a5a3a']], rug: '#3a5a6a', rug2: '#d4a83a' }],
  // 10 gold_cities (western gold town)
  gold_town:     [wGoldTown, {}],
  // 11 empty_city (Chinese city gate with a musician on the wall)
  citygate_china:[wCityGate, { style: 'china', top: '#3a72c0', mid: '#8ec2ea', bot: '#e6e0c8', stone: '#b8a890', roof: '#3a7a7a', accent: '#c9483a' }],
  // 12 inflatable_tanks (1940s London street)
  london:        [wLondon, {}],
  // 13 piltdown (study/study with skull + antique desk)
  interior_study:[wInterior, { mode: 'study', wall: '#8a6a4a', wall2: '#6a4e36', wood: '#5e3c22', floor: '#7a4e2c', floor2: '#68401f', shelfX: 2.6, shelfW: 3.0, frames: [[-1.0, 3.1, 0.9, 1.15, '#5a7a6a'], [1.1, 3.1, 0.8, 1.0, '#7a6a3a']], winX: -3.4, winW: 2.0, skyWall: '#8ab8d8', skyWall2: '#c8e0f0', rug: '#6a3a3a', rug2: '#d4a83a' }],
  // 14 pirate_false_flag (ship deck day)
  deck_day:      [wDeck, { flag: 'black', sail: '#f0e6d0', sailStripe: '#c9483a' }],
  // 15 roman_bread (Roman siege camp outside hillfort)
  roman_camp:    [wRomanCamp, {}],
  // 16 scythian_gifts (ornate Persian palace hall)
  palace_persia: [wPalace, { wall: '#7a2e3c', wall2: '#5a2030', gold: '#e6b84a', teal: '#1e6a7a', floor: '#e8dcc4', floor2: '#d4c4a4', rug: '#8a2a34', rug2: '#e6b84a', throne: '#9a3038', curt: '#1e6a7a' }],
  // 17 tattooed_message (ancient harbour with ships at night)
  cove_night:    [wCove, { night: true, sea: '#18345e', sea2: '#102a4e', dock: '#6a5a52', dock2: '#5a4a44', light: '#ffcf6a' }],
  // 18 caesar_pirates (cove day with pirate ships)
  cove_day:      [wCove, { sea: '#2a7aa8', sea2: '#1e6a98', cliff: '#8a745c', cliff2: '#7a6652' }],
  // 19 persian_cats (Egyptian temple hall)
  egypt_temple:  [wEgypt, { sand: '#e0b878', wall: '#dcbc8c', floor: '#dcb884', floor2: '#cca874', teal: '#2a8a8a', rug: '#b8503a', rug2: '#e6b84a', obelisk: '#c88a5a' }],
  // 20 parthian_shot (steppe at golden hour with horseman camp)
  steppe_dusk:   [wSteppe, { top: '#34589e', mid: '#e8a060', bot: '#f6d2a0', ground: '#8a9a4a', acc: '#a4b25a', hill: '#6a8a44', flag: '#7a4a6a' }],
  // 21 cannae (green field, camp at day)
  field_army:    [wField, { camp: '#b8483a', camp2: '#e6c26a', campB: '#3f66b0', castle: false }],
  // 22 basket_trojan (Egyptian city gate)
  citygate_egypt:[wCityGate, { style: 'egypt', top: '#3a72c0', mid: '#e8b070', bot: '#f4d6a4', stone: '#d8b888', stone2: '#c4a276', roof: '#c9a24a', accent: '#2a8a8a', wood: '#b8704a' }],
  // 23 hannibal_alps (snowy Alps)
  snow_alps:     [wSnow, {}],
  // 24 straw_boats (night river with straw boats)
  river_night:   [wRiverNight, { boats: 2, arrows: false }],
  // 25 white_flag (ship deck with switchable flag)
  deck_flag:     [wDeck, { flag: 'white', sail: '#f0e6d0', sailStripe: '#3a5a9a' }],
  // extras used by variants
  interior_lab:  [wInterior, { mode: 'lab', wall: '#6a727a', wall2: '#4e565e', wood: '#4a3626', floor: '#6a4a30', floor2: '#5a3e28', shelfX: 2.7, shelfW: 3.4, frames: [[-0.6, 3.0, 0.9, 1.1, '#5a7a8a']], rug: '#3a4a5a', rug2: '#c9a24a', winX: -3.3, skyWall: '#8ab8d8', skyWall2: '#c8e0f0' }],
  market_bazaar: [wMarket, {}],
  palace_night:  [wPalace, { night: true, wall: '#4a2246', wall2: '#341630', floor: '#d8ccb8', floor2: '#c4b49c', gold: '#e6b84a', teal: '#2a5a8a', rug: '#6a2244', rug2: '#e6b84a', curt: '#2a5a8a' }],
  // ---- v2 detailed sets ----
  tent_war:      [wTent, {}],
  tent_blue:     [wTent, { flag: '#3a5a9a', rug: '#3a5a6a', valance: '#2f4a7a', tableTop: '#7a5030' }],
  fridge_room:   [wFridge, {}],
  hall_council:  [wHall, { mode: 'council' }],
  hall_bank:     [wHall, { mode: 'bank' }],
  hall_museum:   [wHall, { mode: 'museum' }],
  press_print:   [wPress, { mode: 'print' }],
  press_news:    [wPress, { mode: 'news' }],
  press_radio:   [wPress, { mode: 'radio', night: true }],
  bakery_roman:  [wBakery, {}],
  church_village:[wChurch, {}],
  cave_pirates:  [wCave, { night: true }],
  cave_day:      [wCave, {}],
  depot_1940:    [wDepot, {}],
  dig_piltdown:  [wDig, {}],
  battle_day:    [wBattlefield, {}],
  battle_dusk:   [wBattlefield, { dusk: true }],
  alps_pass:     [wAlpsPass, {}],
  alps_dusk:     [wAlpsPass, { dusk: true }],
  village_goats: [wVillage, {}],
  village_night: [wVillage, { night: true }],
  canyon_dusk:   [wCanyon, { dusk: true }],
  canyon_day:    [wCanyon, {}],
};

export function buildWorlds() {
  const out = {};
  for (const [id, [fn, opts]] of Object.entries(WORLD_DEFS)) {
    const g = G(); g.name = id;
    const w = fn(g, opts);
    out[id] = { group: g, update: w.update || (() => {}) };
  }
  return out;
}
