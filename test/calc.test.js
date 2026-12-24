const test = require('node:test');
const assert = require('node:assert');
const { resumen } = require('../js/calc.js');

const nodo = { grupos: [
  { tareas: [{ e: 'hecho' }, { e: 'proceso' }] },
  { grupos: [{ tareas: [{ e: 'hecho' }, { e: 'pendiente' }] }] },
] };

test('suma tareas de grupos anidados', () => {
  assert.deepStrictEqual(resumen(nodo), { hecho: 2, proceso: 1, pendiente: 1, total: 4, pct: 50 });
});
test('una categoría sin tareas es 0%', () => {
  assert.strictEqual(resumen({}).pct, 0);
});
test('un estado mal escrito cuenta como pendiente', () => {
  assert.strictEqual(resumen({ tareas: [{ e: 'Hehco' }] }).pendiente, 1);
});
