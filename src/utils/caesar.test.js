import test from 'node:test';
import assert from 'node:assert/strict';
import { caesar, clean, format, makeHistogram, standardDeviation } from './caesar.js';

test('clean keeps only letters and expands umlauts', () => {
  assert.equal(clean('Süße Größe, 1 Käse!'), 'SUESSEGROESSEKAESE');
});

test('caesar shifts letters and wraps around', () => {
  assert.equal(caesar('XYZ', 3), 'ABC');
  assert.equal(caesar(caesar('HALLO', 7), 19), 'HALLO');
});

test('format groups letters by five', () => {
  assert.equal(format('ABCDEFG'), 'ABCDE FG');
  assert.equal(format(''), '');
});

test('makeHistogram returns relative frequencies', () => {
  const histogram = makeHistogram('AABZ');
  assert.equal(histogram.length, 26);
  assert.deepEqual([histogram[0], histogram[1], histogram[25]], [0.5, 0.25, 0.25]);
  assert.equal(standardDeviation(histogram, histogram), 0);
});
