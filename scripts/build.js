#!/usr/bin/env node
import { existsSync } from 'fs';
import { execSync } from 'child_process';

const genPath = './tools/generate-llms.js';
try {
  if (existsSync(genPath)) {
    console.log('Running generate-llms.js');
    execSync(`node ${genPath}`, { stdio: 'inherit' });
  } else {
    console.log('No generate-llms.js found, skipping.');
  }
} catch (err) {
  console.warn('generate-llms.js failed (continuing):', err && err.message ? err.message : err);
}

console.log('Running Vite build...');
execSync('npx vite build --outDir dist', { stdio: 'inherit' });
