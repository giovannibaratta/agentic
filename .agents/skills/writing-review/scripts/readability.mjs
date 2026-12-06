#!/usr/bin/env node

// Flesch-Kincaid readability grades for prose text. Zero dependencies, Node >= 18.
//
// Usage:
//   node scripts/readability.mjs path/to/doc.md
//   cat doc.md | node scripts/readability.mjs
//
// Fenced code blocks are stripped automatically; strip tables and raw URLs
// yourself if you want them excluded. Syllable counting is a heuristic —
// treat scores as +/- 1 grade level.

import { readFileSync } from 'node:fs';

const input = process.argv[2] ? readFileSync(process.argv[2], 'utf8') : readFileSync(0, 'utf8');

function syllables(word) {
  word = word.toLowerCase().replace(/[^a-z']/g, '');
  if (!word) return 0;
  if (word.length <= 3) return 1;
  word = word.replace(/(?:[^laeiouy]e|ed|es)$/, '').replace(/^y/, '');
  const groups = word.match(/[aeiouy]{1,2}/g);
  return Math.max(1, groups ? groups.length : 1);
}

const text = input
  .replace(/```[\s\S]*?```/g, ' ') // fenced code blocks (``` or ```lang)
  .replace(/~~~[\s\S]*?~~~/g, ' ') // tilde fences
  .replace(/`[^`]*`/g, ' '); // inline code spans

const words = text.match(/[A-Za-z0-9'’-]+/g) || [];
const sentences = text
  .split(/(?<=[.!?])\s+|\n+/)
  .map((t) => t.trim())
  .filter((t) => /[A-Za-z0-9]/.test(t));

const w = words.length;
const s = Math.max(1, sentences.length);
const syl = words.reduce((sum, x) => sum + syllables(x), 0);
const asl = w / s; // average sentence length
const asyw = w > 0 ? syl / w : 0; // average syllables per word

const readingEase = 206.835 - 1.015 * asl - 84.6 * asyw;
const gradeLevel = 0.39 * asl + 11.8 * asyw - 15.59;

console.log(
  JSON.stringify(
    {
      words: w,
      sentences: s,
      syllables: syl,
      fleschReadingEase: Number(readingEase.toFixed(1)),
      fleschKincaidGrade: Number(gradeLevel.toFixed(1)),
    },
    null,
    2
  )
);
