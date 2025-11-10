const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch'); // v2

const app = express();
const ORIGIN = 'http://localhost:4200';
const UPSTREAM = 'https://freeapi.miniprojectideas.com';

app.use(cors({ origin: ORIGIN, methods: 'GET,POST,PUT,PATCH,DELETE,OPTIONS', allowedHeaders: '*' }));
app.use(express.json({ limit: '5mb' }));

app.get('/ping', (_req, res) => res.send('ok'));

// Proxy pour tout /api/...
app.use('/api', async (req, res) => {
  try {
    const url = UPSTREAM + req.originalUrl; // /api/BigBasket/...
    const headers = { ...req.headers };
    delete headers.host; delete headers.origin; delete headers.referer;
    delete headers['accept-encoding']; delete headers['content-length']; delete headers.connection;

    const init = { method: req.method, headers };
    if (!['GET','HEAD','OPTIONS'].includes(req.method)) {
      init.body = req.is('application/json') ? JSON.stringify(req.body) : req.body;
      headers['content-type'] = headers['content-type'] || 'application/json';
    }

    console.log('[PROXY]', req.method, url);
    const r = await fetch(url, init);
    const body = await r.buffer();

    res.set('Access-Control-Allow-Origin', ORIGIN);
    res.status(r.status);
    res.set('content-type', r.headers.get('content-type') || 'application/json');
    res.send(body);
  } catch (e) {
    console.error('[PROXY ERROR]', e.message);
    res.status(502).send('Proxy error');
  }
});

app.listen(3000, () => console.log('CORS proxy running at http://localhost:3000'));