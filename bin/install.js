#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const SKILLS_SOURCE = path.join(__dirname, '..', 'skills');
const TARGET_DIR = path.join(process.cwd(), '.claude', 'commands');

// Skills that become slash commands (user-invocable)
const COMMANDS = [
  'skill-creator',
  'content-brief',
  'blog-post',
  'seo-optimize',
  'campaign-brief',
  'ad-copy',
  'promo-language-kit',
  'social-post',
  'content-calendar',
];

// File merge order per skill (SKILL.md first, then reference files)
const FILE_ORDER = {
  'skill-creator':    ['SKILL.md', 'references/schemas.md'],
  'content-brief':    ['SKILL.md', 'TEMPLATES.md'],
  'blog-post':        ['SKILL.md', 'SEO_CHECKLIST.md'],
  'seo-optimize':     ['SKILL.md', 'AUDIT_CRITERIA.md'],
  'campaign-brief':   ['SKILL.md', 'TEMPLATES.md'],
  'ad-copy':          ['SKILL.md', 'PLATFORM_SPECS.md'],
  'promo-language-kit': ['SKILL.md'],
  'social-post':      ['SKILL.md', 'PLATFORM_GUIDE.md'],
  'content-calendar': ['SKILL.md', 'PLANNING_GUIDE.md'],
};

// Read and merge all .md files in a skill directory into one string
function mergeSkillFiles(skillDir, skillName) {
  const order = FILE_ORDER[skillName] || [];
  const parts = [];

  for (const filename of order) {
    const filePath = path.join(skillDir, filename);
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8').trim();
      parts.push(content);
    }
  }

  return parts.join('\n\n---\n\n');
}

// Read brand-voice content (all files merged) to prepend to every command
function loadBrandVoice() {
  const brandDir = path.join(SKILLS_SOURCE, 'brand-voice');
  if (!fs.existsSync(brandDir)) return '';

  const files = ['SKILL.md', 'VOICE_GUIDE.md', 'PERSONAS.md'];
  const parts = [];

  for (const filename of files) {
    const filePath = path.join(brandDir, filename);
    if (fs.existsSync(filePath)) {
      parts.push(fs.readFileSync(filePath, 'utf8').trim());
    }
  }

  return parts.join('\n\n---\n\n');
}

console.log('');
console.log('  Aceable Marketing Skills — Claude Code Installer');
console.log('  ==================================================');
console.log('');

// Check if we're in a reasonable directory
const cwd = process.cwd();
const hasProject = fs.existsSync(path.join(cwd, '.git'))
  || fs.existsSync(path.join(cwd, 'package.json'))
  || fs.existsSync(path.join(cwd, '.claude'))
  || fs.existsSync(path.join(cwd, 'CLAUDE.md'));

if (!hasProject) {
  console.log('  Warning: This directory doesn\'t look like a project root.');
  console.log('  Commands will be installed to: ' + TARGET_DIR);
  console.log('  Make sure you\'re in the right directory.');
  console.log('');
}

// Create target directory
fs.mkdirSync(TARGET_DIR, { recursive: true });

// Load brand-voice content to embed in every command
const brandVoice = loadBrandVoice();
if (brandVoice) {
  console.log('  [loaded] brand-voice (embedded in all commands)');
} else {
  console.log('  [warn] brand-voice not found — commands will install without it');
}

let installed = 0;
let skipped = 0;

for (const cmd of COMMANDS) {
  const srcDir = path.join(SKILLS_SOURCE, cmd);
  const destFile = path.join(TARGET_DIR, cmd + '.md');

  if (!fs.existsSync(srcDir)) {
    console.log('  [skip] ' + cmd + ' — source not found');
    skipped++;
    continue;
  }

  // Merge skill files into a single .md
  const skillContent = mergeSkillFiles(srcDir, cmd);

  // Combine: brand-voice context + skill content (skip brand-voice for non-marketing skills)
  const skipBrandVoice = ['skill-creator'];
  const fullContent = (brandVoice && !skipBrandVoice.includes(cmd))
    ? brandVoice + '\n\n---\n\n' + skillContent
    : skillContent;

  const action = fs.existsSync(destFile) ? 'update' : 'install';
  console.log('  [' + action + '] ' + cmd + '.md');

  fs.writeFileSync(destFile, fullContent, 'utf8');
  installed++;
}

console.log('');
console.log('  Done! ' + installed + ' commands installed to .claude/commands/');
if (skipped > 0) {
  console.log('  (' + skipped + ' skipped)');
}
console.log('');
console.log('  Getting started:');
console.log('    1. Open Claude Code in this project');
console.log('    2. Type /blog-post 5 tips for new teen drivers');
console.log('    3. Brand voice is baked into every marketing command automatically');
console.log('');
console.log('  All 9 commands:');
console.log('    /skill-creator        /content-brief      /blog-post');
console.log('    /seo-optimize         /campaign-brief     /ad-copy');
console.log('    /promo-language-kit   /social-post        /content-calendar');
console.log('');
