import test from 'node:test';
import assert from 'node:assert/strict';

import { keepPlaces } from '../web/ui.js';

test('a view opens at its top the first time and where it was left after that', () => {
  const win = { scrollY: 940, scrollTo({ top }) { this.scrollY = top; } };
  const places = keepPlaces(win);
  places.leave('live');
  places.enter('alerts');
  assert.equal(win.scrollY, 0);
  win.scrollY = 120;
  places.leave('alerts');
  places.enter('live');
  assert.equal(win.scrollY, 940);
  places.leave('live');
  places.enter('alerts');
  assert.equal(win.scrollY, 120);
});
