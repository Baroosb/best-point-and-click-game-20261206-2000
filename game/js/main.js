// Main: boot, scene rendering, hotspot handling and the puzzle chain.
// The Clockwork Lighthouse — Pip must trade, carry and use four objects
// in story order to relight the great lamp before the packet ship arrives.

import { SCENES, cottageArt, lampRoomArt } from './scenes.js';
import { pipFigure, martaFigure, biscuitFigure, walkPipTo, makeActor } from './actors.js';
import { DialogueBox, martaLine, LOOK_TEXT } from './dialogue.js';
import { Inventory } from './inventory.js';
import { clickSound, pickupSound, successSound, thudSound } from './audio.js';

const artEl = document.getElementById('scene-art');
const hotspotEl = document.getElementById('hotspot-layer');
const actorEl = document.getElementById('actor-layer');
const tipEl = document.getElementById('verb-tip');
const sceneNameEl = document.getElementById('scene-name');
const invEl = document.getElementById('inventory-items');
const dialogue = new DialogueBox(
  document.getElementById('speaker-name'),
  document.getElementById('dialogue-text'),
);

const state = {
  scene: 'cottage',
  flags: { hasKey: false, lampLit: false, metMarta: false, gearsOiled: false, housingOpen: false },
  taken: { fish: false, oil: false, match: false },
};
const inventory = new Inventory();
inventory.onChange = () => inventory.renderInto(invEl);
inventory.renderInto(invEl);

// Screenshot staging helpers (also handy for curious players in devtools).
window.__game = { state, inventory, goScene, lightLamp };

let pipEl = null;

function renderScene() {
  const scene = SCENES[state.scene];
  sceneNameEl.textContent = scene.name;
  artEl.innerHTML = state.scene === 'cottage' ? cottageArt() : lampRoomArt(state.flags.lampLit);
  actorEl.innerHTML = '';
  hotspotEl.innerHTML = '';

  if (state.scene === 'cottage') {
    const marta = makeActor('marta', martaFigure(), 'Marta', 76, '7%');
    actorEl.appendChild(marta);
    const cat = makeActor('biscuit', biscuitFigure(), 'Biscuit', 26, '16%');
    actorEl.appendChild(cat);
  }
  pipEl = makeActor('pip', pipFigure(), 'Pip', state.scene === 'cottage' ? 46 : 24, '5%');
  actorEl.appendChild(pipEl);

  for (const spot of scene.hotspots) {
    if (spot.id === 'pantry' && state.taken.fish) continue;
    if (spot.id === 'shelf' && state.taken.oil) continue;
    if (spot.id === 'table' && state.taken.match) continue;
    const btn = document.createElement('button');
    btn.className = 'hotspot';
    btn.dataset.label = spot.label;
    btn.dataset.hotspot = spot.id;
    btn.style.left = spot.x + '%';
    btn.style.top = spot.y + '%';
    btn.setAttribute('aria-label', spot.verb + ' ' + spot.label);
    btn.addEventListener('mouseenter', () => {
      tipEl.textContent = spot.verb + ' · ' + spot.label;
      tipEl.classList.add('show');
      document.body.style.cursor = 'pointer';
    });
    btn.addEventListener('mouseleave', () => {
      tipEl.classList.remove('show');
      document.body.style.cursor = 'default';
    });
    btn.addEventListener('click', () => onHotspot(spot));
    hotspotEl.appendChild(btn);
  }
}

function onHotspot(spot) {
  clickSound();
  walkPipTo(pipEl, spot.x, () => actOn(spot));
}

function say(line) { dialogue.say('Pip', line); }
function sayAs(name, line) { dialogue.say(name, line); }

function actOn(spot) {
  const sel = inventory.selected;
  // Right-click style looking: Alt-click or a selected nothing + Look verb reads flavour.
  if (spot.lookKey && sel === null && spot.verb === 'Look') {
    say(LOOK_TEXT[spot.lookKey]);
    return;
  }
  switch (spot.id) {
    case 'pantry': takeItem('fish', 'A dried fish, stiff as a plank. Biscuit\'s favourite currency.'); break;
    case 'shelf': takeItem('oil', 'The oil can — full, heavy, smelling of brass and storms past.'); break;
    case 'table': takeItem('match', 'One storm-match, dry as tinder. It will burn even in this wind — once.'); break;
    case 'cat': talkToBiscuit(); break;
    case 'marta': talkToMarta(); break;
    case 'door': tryDoor(); break;
    case 'window': say(LOOK_TEXT.window); break;
    case 'gears': useOnGears(); break;
    case 'housing': useOnHousing(); break;
    case 'lamp': useOnLamp(sel); break;
    case 'stairs': goScene('cottage', 'Back down the seventy-one steps, knees complaining like Marta\'s.'); break;
    default: if (spot.lookKey) say(LOOK_TEXT[spot.lookKey]);
  }
}

function takeItem(id, line) {
  state.taken[id === 'fish' ? 'fish' : id === 'oil' ? 'oil' : 'match'] = true;
  inventory.add(id);
  pickupSound();
  say(line);
  renderScene();
  inventory.renderInto(invEl);
}

function talkToBiscuit() {
  if (state.flags.hasKey) { sayAs('Biscuit', 'Purrrr. (The trade is done and Biscuit regrets nothing.)'); return; }
  if (inventory.has('fish')) {
    inventory.remove('fish');
    inventory.add('key');
    state.flags.hasKey = true;
    successSound();
    sayAs('Biscuit', 'Mrrrow! *drops the brass key, takes the fish* (A fair trade, honourably done.)');
    inventory.renderInto(invEl);
    return;
  }
  sayAs('Biscuit', 'Mrrp. (She guards the brass key on her collar. Her eyes flick to the pantry: fish first, human.)');
}

function talkToMarta() {
  state.flags.metMarta = true;
  sayAs('Marta', martaLine(state.flags));
}

function tryDoor() {
  if (inventory.has('key')) {
    successSound();
    goScene('lamp', 'The brass key turns like it was oiled yesterday. Seventy-one steps up — the lamp room, dark as a well.');
  } else {
    thudSound();
    say('Locked fast. The brass key is... on a cat. Of course it is.');
  }
}

function useOnGears() {
  if (state.flags.gearsOiled) { say('The gears gleam with fresh oil and turn at a fingertip\'s touch.'); return; }
  if (inventory.has('oil')) {
    state.flags.gearsOiled = true;
    inventory.remove('oil');
    successSound();
    say('Oil, worked into every tooth of the clockwork. The great lens creeps — then turns, smooth as silk.');
    inventory.renderInto(invEl);
  } else {
    say('Dry as bone. These gears need oil before anything else can move.');
  }
}

function useOnHousing() {
  if (state.flags.housingOpen) { say('The housing stands open, waiting for flame.'); return; }
  if (!state.flags.gearsOiled) { say('The housing lock is stiff — and turning the lens would grind dry gears. Oil first, Marta always said.'); return; }
  if (inventory.has('key')) {
    state.flags.housingOpen = true;
    successSound();
    say('The brass key fits the housing lock too. Click — open. The wick stands ready.');
  } else {
    say('The housing wants the brass key.');
  }
}

function useOnLamp(sel) {
  if (state.flags.lampLit) { say('The great lamp burns. Somewhere out there, a ship is turning for home.'); return; }
  if (!state.flags.gearsOiled) { say(LOOK_TEXT.lamp + ' The gears are dry, though — oil first.'); return; }
  if (!state.flags.housingOpen) { say('The lamp is shut in its housing. The brass key opens it — after the gears are oiled.'); return; }
  if (inventory.has('match') || sel === 'match') {
    inventory.remove('match');
    lightLamp();
  } else {
    say('Open, oiled, ready — all it wants now is a flame. A storm-match would do it.');
  }
}

function lightLamp() {
  state.flags.lampLit = true;
  successSound();
  renderScene();
  sayAs('Marta', martaLine(state.flags));
  const card = document.createElement('div');
  card.id = 'ending-card';
  card.innerHTML = '<h2>The Light Returns</h2><p>The great lamp flares gold across the black water. Far out, the packet ship answers with three blasts of her horn and turns — safe — for home.</p><p><strong>The End — the ship is saved. Thank you for keeping the light.</strong></p>';
  document.getElementById('viewport').appendChild(card);
}

function goScene(name, line) {
  state.scene = name;
  renderScene();
  inventory.renderInto(invEl);
  if (line) say(line);
}

renderScene();
