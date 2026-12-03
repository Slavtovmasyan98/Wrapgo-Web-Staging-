// Writes public/landing/env.js before `npm start` / `npm run build`.
// The static landing page reads the Supabase project from it, so every
// environment (staging, production) uses its own REACT_APP_* variables
// instead of a project hard-coded in public/landing/index.html.
const fs = require('fs');
const path = require('path');

const env = {
  SUPABASE_URL: process.env.REACT_APP_SUPABASE_URL || '',
  SUPABASE_ANON_KEY: process.env.REACT_APP_SUPABASE_ANON_KEY || '',
};

if (!env.SUPABASE_URL || !env.SUPABASE_ANON_KEY) {
  console.warn('[write-landing-env] REACT_APP_SUPABASE_URL or REACT_APP_SUPABASE_ANON_KEY is not set; the landing contact and fleet forms will be disabled.');
}

const out = path.join(__dirname, '..', 'public', 'landing', 'env.js');
fs.writeFileSync(out, `window.WRAPGO_ENV = ${JSON.stringify(env)};\n`);
console.log(`[write-landing-env] wrote ${path.relative(process.cwd(), out)} for ${env.SUPABASE_URL || '(no project)'}`);
