// Inventory: the items Pip carries, their little drawn icons, and selection.

export const ITEM_DEFS = {
  fish: { name: 'Dried Fish', icon: fishIcon },
  key: { name: 'Brass Key', icon: keyIcon },
  oil: { name: 'Oil Can', icon: oilIcon },
  match: { name: 'Storm-Match', icon: matchIcon },
};

function fishIcon() {
  return '<svg width="34" height="22" viewBox="0 0 34 22"><path d="M2 11 Q10 2 20 5 Q28 7 30 11 Q28 15 20 17 Q10 20 2 11 Z" fill="#c98a4b" stroke="#7a4a1e" stroke-width="1.5"/><path d="M30 11 L34 5 L34 17 Z" fill="#a96f35"/><circle cx="9" cy="10" r="1.8" fill="#241610"/></svg>';
}
function keyIcon() {
  return '<svg width="34" height="22" viewBox="0 0 34 22"><circle cx="8" cy="11" r="5.5" fill="none" stroke="#e8a93d" stroke-width="3"/><path d="M13 11 L31 11 M26 11 L26 17 M30 11 L30 15" stroke="#e8a93d" stroke-width="3" fill="none"/></svg>';
}
function oilIcon() {
  return '<svg width="30" height="24" viewBox="0 0 30 24"><path d="M8 9 L22 9 L24 22 L6 22 Z" fill="#5b7186" stroke="#2c3e4f" stroke-width="1.5"/><path d="M13 9 L20 2 L23 4 L17 9" fill="#8899aa" stroke="#2c3e4f" stroke-width="1.2"/><rect x="11" y="13" width="8" height="5" fill="#e8a93d"/></svg>';
}
function matchIcon() {
  return '<svg width="30" height="24" viewBox="0 0 30 24"><path d="M6 20 L20 7" stroke="#b07a3f" stroke-width="3"/><ellipse cx="22" cy="5" rx="4.5" ry="5.5" fill="#d95f33" transform="rotate(35 22 5)"/><ellipse cx="22.5" cy="4" rx="2" ry="3" fill="#ffd970" transform="rotate(35 22 4)"/></svg>';
}

export class Inventory {
  constructor() {
    this.items = [];
    this.selected = null;
    this.onChange = null;
  }
  has(id) { return this.items.includes(id); }
  add(id) {
    if (!this.has(id)) this.items.push(id);
    this.changed();
  }
  remove(id) {
    this.items = this.items.filter((x) => x !== id);
    if (this.selected === id) this.selected = null;
    this.changed();
  }
  select(id) {
    this.selected = this.selected === id ? null : id;
    this.changed();
  }
  changed() { if (this.onChange) this.onChange(this); }
  renderInto(el) {
    el.innerHTML = '';
    for (const id of this.items) {
      const def = ITEM_DEFS[id];
      const btn = document.createElement('button');
      btn.className = 'inv-item' + (this.selected === id ? ' selected' : '');
      btn.dataset.item = id;
      btn.innerHTML = def.icon() + '<span class="inv-name">' + def.name + '</span>';
      btn.addEventListener('click', () => this.select(id));
      el.appendChild(btn);
    }
    if (this.items.length === 0) {
      const empty = document.createElement('span');
      empty.textContent = '(empty pockets)';
      empty.style.opacity = '.55';
      empty.style.fontSize = '13px';
      el.appendChild(empty);
    }
  }
}
