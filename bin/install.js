#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const SKILLS_SOURCE = path.join(__dirname, '..', 'skills');
const TARGET_DIR = path.join(process.cwd(), '.claude', 'skills');

const SKILLS = [
  'brand-voice',
  'content-brief',
  'blog-post',
  'seo-optimize',
  'campaign-brief',
  'ad-copy',
  'social-post',
  'content-calendar',
];

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

console.log('');
console.log('  Aceable Marketing Skills — Claude Code Installer');
console.log('  ==================================================');
console.log('');

// Check if we're in a reasonable directory (has .git, package.json, or .claude)
const cwd = process.cwd();
const hasProject = fs.existsSync(path.join(cwd, '.git'))
  || fs.existsSync(path.join(cwd, 'package.json'))
  || fs.existsSync(path.join(cwd, '.claude'))
  || fs.existsSync(path.join(cwd, 'CLAUDE.md'));

if (!hasProject) {
  console.log('  Warning: This directory doesn\'t look like a project root.');
  console.log('  Skills will be installed to: ' + TARGET_DIR);
  console.log('  Make sure you\'re in the right directory.');
  console.log('');
}

let installed = 0;
let skipped = 0;

for (const skill of SKILLS) {
  const src = path.join(SKILLS_SOURCE, skill);
  const dest = path.join(TARGET_DIR, skill);

  if (!fs.existsSync(src)) {
    console.log('  [skip] ' + skill + ' — source not found');
    skipped++;
    continue;
  }

  if (fs.existsSync(dest)) {
    // Overwrite existing skill files
    console.log('  [update] ' + skill);
  } else {
    console.log('  [install] ' + skill);
  }

  copyDir(src, dest);
  installed++;
}

console.log('');
console.log('  Done! ' + installed + ' skills installed to .claude/skills/');
if (skipped > 0) {
  console.log('  (' + skipped + ' skipped)');
}
console.log('');
console.log('  Getting started:');
console.log('    1. Open Claude Code in this project');
console.log('    2. Type /blog-post 5 tips for new teen drivers');
console.log('    3. brand-voice loads automatically');
console.log('');
console.log('  All 8 skills:');
console.log('    /content-brief      /blog-post          /seo-optimize');
console.log('    /campaign-brief     /ad-copy            /social-post');
console.log('    /content-calendar   (brand-voice auto-loads with every skill)');
console.log('');
