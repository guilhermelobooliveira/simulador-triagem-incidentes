'use strict';
const assert = require('node:assert/strict');
const T = require('../core.js');

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`✓ ${name}`);
}

const expected = {
  critico: ['P1', 'P1', 'P2', 'P2'],
  alto: ['P1', 'P2', 'P2', 'P3'],
  medio: ['P2', 'P2', 'P3', 'P3'],
  baixo: ['P3', 'P3', 'P4', 'P4']
};

test('matriz padrão: verifica todas as 16 combinações', () => {
  for (const impact of T.IMPACTS) {
    T.URGENCIES.forEach((urgency, index) => {
      assert.equal(T.calculatePriority(impact, urgency), expected[impact][index]);
    });
  }
});

test('matriz padrão é válida e clonagem pode ser personalizada sem alterá-la', () => {
  assert.deepEqual(T.validateMatrix(T.DEFAULT_MATRIX), { valid: true, error: '' });
  const custom = T.cloneMatrix(T.DEFAULT_MATRIX);
  custom.critico.baixa = 'P1';
  assert.equal(T.calculatePriority('critico', 'baixa', custom), 'P1');
  assert.equal(T.calculatePriority('critico', 'baixa'), 'P2');
});

test('rejeita valores inválidos de impacto, urgência e matriz', () => {
  assert.throws(() => T.calculatePriority('extremo', 'imediata'), /Impacto inválido/);
  assert.throws(() => T.calculatePriority('alto', 'agora'), /Urgência inválida/);
  const invalid = T.cloneMatrix(T.DEFAULT_MATRIX);
  invalid.alto.normal = 'P0';
  assert.equal(T.validateMatrix(invalid).valid, false);
  assert.throws(() => T.calculatePriority('alto', 'normal', invalid), /Prioridade inválida/);
});

const validIncident = {
  title: 'Acesso ao portal lento',
  description: 'A página demora a carregar.',
  scope: 'varios',
  impact: 'medio',
  urgency: 'alta'
};

test('aceita um cenário completo e válido', () => {
  assert.equal(T.validateIncident(validIncident).valid, true);
  assert.deepEqual(T.validateIncident(validIncident).errors, []);
});

test('valida campos obrigatórios e enums', () => {
  const result = T.validateIncident({ title: ' ', description: '', scope: 'todos', impact: 'x', urgency: '' });
  assert.equal(result.valid, false);
  assert.equal(result.errors.length, 5);
});

test('aplica limites de tamanho do resumo e da descrição', () => {
  const result = T.validateIncident({ ...validIncident, title: 'x'.repeat(101), description: 'x'.repeat(501) });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some(message => message.includes('100 caracteres')));
  assert.ok(result.errors.some(message => message.includes('500 caracteres')));
});

test('cenário crítico e urgente recebe P1; baixa abrangência segue orientação genérica', () => {
  assert.equal(T.calculatePriority('critico', 'imediata'), 'P1');
  const guidance = T.getGuidance('critico', 'imediata', 'P1', 'amplo');
  assert.match(guidance, /prioridade máxima/i);
  assert.match(guidance, /valid[e|e] quantas pessoas|confirme quantas pessoas/i);
  assert.match(guidance, /educativa/i);
});

test('cenário de baixo impacto e baixa urgência recebe P4', () => {
  assert.equal(T.calculatePriority('baixo', 'baixa'), 'P4');
  assert.match(T.getGuidance('baixo', 'baixa', 'P4', 'um'), /fluxo normal/i);
});

console.log(`\n${passed} testes passaram.`);
