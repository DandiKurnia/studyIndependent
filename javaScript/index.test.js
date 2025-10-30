import { test } from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

test('sum function should add two positive numbers correctly', () => {
  const result = sum(4, 5);
  assert.strictEqual(result, 9);
});

test('sum function should add two negative numbers correctly', () => {
  const result = sum(-3, -7);
  assert.strictEqual(result, -10);
});

test('sum function should add positive and negative numbers correctly', () => {
  const result = sum(10, -5);
  assert.strictEqual(result, 5);
});

test('sum function should handle zero values correctly', () => {
  const result1 = sum(0, 5);
  const result2 = sum(5, 0);
  const result3 = sum(0, 0);
  
  assert.strictEqual(result1, 5);
  assert.strictEqual(result2, 5);
  assert.strictEqual(result3, 0);
});

test('sum function should handle decimal numbers correctly', () => {
  const result = sum(1.5, 2.3);
  assert.strictEqual(result, 3.8);
});

test('sum function should handle large numbers correctly', () => {
  const result = sum(1000000, 2000000);
  assert.strictEqual(result, 3000000);
});