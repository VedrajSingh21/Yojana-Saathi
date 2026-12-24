import express from 'express';
import compression from 'compression';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDemoRoadmap, inspectDemoMessage } from './src/utils/demoPlanner.js';

const app = express();
const root = path.dirname(fileURLToPath(import.meta.url));
app.disable('x-powered-by');
app.use(compression());
app.use('/api', (req, res, next) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  next();
});
app.get('/api/health', (_req, res) => res.json({ status: 'healthy', mode: 'offline-demo', authentication: false, providers: false }));

// Reject sensitive requests before parsing their bodies. Production authentication,
// memory, identity verification and speech services need independent secure designs.
app.use('/api/auth', (_req, res) => res.status(503).json({ success: false, message: 'Accounts and identity verification are disabled in this demo.' }));
app.post(['/api/ai/stt', '/api/ai/tts'], (_req, res) => res.status(503).json({ success: false, message: 'Speech providers are disabled in this demo.' }));

app.use('/api/ai', express.json({ limit: '16kb' }));
app.post('/api/ai/planner', (req, res) => {
  // Never read household records or accept caller-chosen identities.
  const { prompt, lang, state } = req.body ?? {};
  if (typeof prompt !== 'string' || !prompt.trim() || prompt.length > 2000) {
    return res.status(400).json({ success: false, errors: [{ msg: 'Prompt is required (1–2000 characters).' }] });
  }
  return res.json({ success: true, reply: buildDemoRoadmap(prompt, lang, state) });
});
app.post('/api/ai/scam-scan', (req, res) => {
  const { message } = req.body ?? {};
  if (typeof message !== 'string' || !message.trim() || message.length > 5000) {
    return res.status(400).json({ success: false, message: 'A redacted sample message (1–5000 characters) is required.' });
  }
  return res.json({ success: true, data: inspectDemoMessage(message) });
});
app.use('/api', (_req, res) => res.status(404).json({ success: false, message: 'API route not available.' }));

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(root, 'dist')));
  app.get(/.*/, (_req, res) => res.sendFile(path.join(root, 'dist', 'index.html')));
}

// Never expose received content, URLs, provider messages or stack traces.
app.use((err, _req, res, _next) => {
  const status = err.type === 'entity.too.large' ? 413 : err.status === 400 ? 400 : 500;
  res.status(status).json({ success: false, message: status === 413 ? 'Request too large.' : status === 400 ? 'Invalid request body.' : 'Server error.' });
});

export default app;

// Importing the app (Vercel or tests) must never open a socket.
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 5000);
  app.listen(port, '127.0.0.1', () => console.log(`Yojana Saathi offline demo listening on http://127.0.0.1:${port}`));
}
