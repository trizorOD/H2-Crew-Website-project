// Saves every form submission as one JSON line in server/data/submissions.jsonl,
// so nothing is lost even if email is not set up yet.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = process.env.DATA_DIR || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../data');
const FILE = path.join(DIR, 'submissions.jsonl');

export async function saveSubmission(entry) {
  await fs.mkdir(DIR, { recursive: true });
  await fs.appendFile(FILE, JSON.stringify(entry) + '\n', 'utf8');
}
