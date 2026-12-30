import test from 'node:test';
import assert from 'node:assert/strict';
import {yearsInPractice} from '../src/experience.js';

test('practice anniversary advances at midnight in Odisha on 27 July',()=>{
  assert.equal(yearsInPractice(new Date('1995-07-27T00:00:00+05:30')),0);
  assert.equal(yearsInPractice(new Date('2026-07-26T18:29:59Z')),30);
  assert.equal(yearsInPractice(new Date('2026-07-26T18:30:00Z')),31);
  assert.equal(yearsInPractice(new Date('2027-07-27T00:00:00+05:30')),32);
});
