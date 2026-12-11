const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
test('mostra caminhos para os interesses e orienta quando nada foi escolhido', () => {
  const script = fs.readFileSync('dist/index.html', 'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
  const listeners = {}, list = { children: [], replaceChildren() { this.children = []; }, append(item) { this.children.push(item); } };
  const form = { addEventListener: (name, fn) => { listeners[name] = fn; } }, result = { classList: { add() {}, remove() {} } };
  let selected = ['tech', 'creative'];
  const document = { querySelector: id => ({ '#form': form, '#result': result, '#list': list })[id], createElement: () => ({}) };
  const FormData = class { getAll() { return selected; } };
  vm.runInNewContext(script, { document, FormData }); listeners.submit({ preventDefault() {}, target: {} });
  assert.equal(list.children.length, 2); assert.match(list.children[0].textContent, /Tecnologia/);
  selected = []; listeners.submit({ preventDefault() {}, target: {} }); assert.match(list.children[0].textContent, /Selecione/);
});
