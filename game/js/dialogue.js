// Dialogue: Marta's memory-aware lines and the flavour text for looking.

export class DialogueBox {
  constructor(nameEl, textEl) {
    this.nameEl = nameEl;
    this.textEl = textEl;
  }
  say(speaker, line) {
    this.nameEl.textContent = speaker;
    this.textEl.textContent = line;
  }
}

// Marta remembers: her lines change once Pip has the key, and again once
// the lamp is lit. flags: { hasKey, lampLit, metMarta }
export function martaLine(flags) {
  if (flags.lampLit) {
    return 'You did it, Pip. That light out there — that is a ship turning safe for home.';
  }
  if (flags.hasKey) {
    return 'That key on Biscuit\'s collar? Clever cat, cleverer apprentice. Up you go — oil the gears first, then the housing, then a match. In that order, mind.';
  }
  if (flags.metMarta) {
    return 'Still dark, still blowing. Biscuit has my brass key on her collar, and that cat only trades for one thing: a dried fish from the pantry.';
  }
  return 'Pip! The lamp died an hour ago and the packet ship is due through the rocks. My knees won\'t take those stairs — the light is yours to save tonight.';
}

export const LOOK_TEXT = {
  cat: 'Biscuit, ship\'s cat and keeper of secrets. Something brass glints on her collar.',
  pantry: 'The pantry: jars, rope, a coil of wick — and a dried fish hanging by the window.',
  shelf: 'A shelf of keeper\'s tools. The oil can is full; the gears upstairs will be thirsty.',
  table: 'On the table: Marta\'s storm-matches, kept dry in a tin since the last big blow.',
  door: 'The lamp-room door. Heavy oak, one brass lock, and seventy-one steps of dark beyond it.',
  gears: 'The clockwork that turns the great lens. Beautiful, intricate — and bone dry.',
  housing: 'The lamp housing. Its brass lock plate matches a certain cat-guarded key.',
  lamp: 'The great lamp itself, cold and dark. It wants oil in its gears, an open housing, and one brave flame.',
  window: 'Through the glass: black sea, white teeth of foam, and — far off — a ship\'s light, waiting for ours.',
  stairs: 'Seventy-one iron steps, worn smooth by forty years of keepers\' boots.',
};
