import { test } from 'node:test';
import assert from 'node:assert/strict';
import { horaMadrid } from '../src/horario.js';
test('invierno', () => assert.equal(horaMadrid('2026-01-15T10:30:00Z'), '11:30'));
