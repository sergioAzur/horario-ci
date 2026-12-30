import { test } from 'node:test';
import assert from 'node:assert/strict';
import { horaMadrid } from '../src/horario.js';
test('invierno', () => assert.equal(horaMadrid('2026-01-15T10:30:00Z'), '11:30'));
test('inicio del horario de verano', () => assert.equal(horaMadrid('2026-03-29T10:30:00Z'), '12:30'));
test('fin del horario de verano', () => assert.equal(horaMadrid('2026-10-25T01:30:00Z'), '02:30'));
