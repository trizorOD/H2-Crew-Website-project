import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { validateContact, validateQuote } from './lib/validate.js';
import { saveSubmission } from './lib/store.js';
import { notify } from './lib/mailer.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '../dist');
const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const app = express();
app.set('trust proxy', 1);
app.disable('x-powered-by');

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        fontSrc: ["'self'", 'data:'],
        imgSrc: ["'self'", 'data:'],
        scriptSrc: ["'self'"],
        connectSrc: ["'self'"],
      },
    },
  })
);
app.use(compression());
app.use(express.json({ limit: '20kb' }));

// ---------- API ----------
const api = express.Router();
api.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: 'draft-7', legacyHeaders: false,
  message: { error: 'Too many requests. Please try again later or call us at (754) 704-2090.' } }));

api.get('/health', (_req, res) => res.json({ ok: true }));

function handler(kind, validate, successMessage) {
  return async (req, res) => {
    // simple bot trap: real people never fill the hidden "website" field
    if (req.body && req.body.website) return res.json({ ok: true, message: successMessage });
    const { data, errors } = validate(req.body || {});
    if (errors.length) return res.status(400).json({ error: errors[0], errors });
    const entry = { id: crypto.randomUUID(), kind, receivedAt: new Date().toISOString(), ip: req.ip, ...data };
    try {
      await saveSubmission(entry);
    } catch (err) {
      console.error('Could not save submission', err);
      return res.status(500).json({ error: 'Something went wrong. Please call us at (754) 704-2090.' });
    }
    notify(entry).catch((err) => console.error('Email notification failed:', err.message));
    res.status(201).json({ ok: true, id: entry.id, message: successMessage });
  };
}

api.post('/contact', handler('contact', validateContact, "Thank you! We'll get back to you shortly."));
api.post('/quote', handler('quote', validateQuote, "Thanks! We'll send you a recruitment plan and a price."));
api.use((_req, res) => res.status(404).json({ error: 'Not found' }));
app.use('/api', api);

// ---------- React app ----------
if (fs.existsSync(DIST)) {
  app.use('/assets', express.static(path.join(DIST, 'assets'), { immutable: true, maxAge: '1y' }));
  app.use(express.static(DIST, { maxAge: '1h', index: false }));
  // client-side routing: every other GET returns index.html
  app.get('*', (_req, res) => res.sendFile(path.join(DIST, 'index.html')));
} else if (isProd) {
  console.warn('No build found. Run "npm run build" first.');
}

app.use((err, _req, res, _next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid request.' });
  console.error(err);
  res.status(500).json({ error: 'Server error.' });
});

app.listen(PORT, () => console.log(`H2 Crew server on http://localhost:${PORT}${isProd ? '' : ' (API; site on http://localhost:5173 in dev)'}`));
