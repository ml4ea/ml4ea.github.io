import fs from 'node:fs/promises';

const url = process.env.PUBLIC_SUPABASE_URL?.trim();
const key = process.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
if (!url || !key) throw new Error('Supabase public repository variables are required.');
if (new URL(url).protocol !== 'https:') throw new Error('Supabase URL must use HTTPS.');

let lastError;
for (let attempt = 1; attempt <= 3; attempt += 1) {
  try {
    const response = await fetch(new URL('/rest/v1/discussion_categories?select=slug,visibility&order=sort_order&limit=10', url), {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(20_000),
      cache: 'no-store',
    });
    if (!response.ok) throw new Error(`Supabase database request returned HTTP ${response.status}.`);
    const categories = await response.json();
    if (!Array.isArray(categories) || categories.length !== 5
      || categories.some((category) => typeof category.slug !== 'string' || category.visibility !== 'public')) {
      throw new Error('Unexpected public discussion category response.');
    }
    const message = `Supabase database health check passed at ${new Date().toISOString()}: five public categories accessible.`;
    console.log(message);
    if (process.env.GITHUB_STEP_SUMMARY) await fs.appendFile(process.env.GITHUB_STEP_SUMMARY, `${message}\n`);
    process.exit(0);
  } catch (error) {
    lastError = error;
    console.error(`Attempt ${attempt}/3: ${error.message}`);
    if (attempt < 3) await new Promise((resolve) => setTimeout(resolve, 5000));
  }
}
if (process.env.GITHUB_STEP_SUMMARY) {
  await fs.appendFile(process.env.GITHUB_STEP_SUMMARY, 'Supabase database health check failed after three attempts. Check project status, public API variables, and network availability. A paused project may require manual restoration.\n');
}
throw lastError;
