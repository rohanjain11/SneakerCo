import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, 'data', 'forum.json');

const initialThreads = [
  { id: 1, category: 'Shipping & Delivery', title: 'How long does shipping to Canada usually take?', author: 'Jordan K.', createdAt: 'March 7, 2026', status: 'Open — Awaiting Response', question: 'I live in Toronto and I am thinking about ordering the Grey Adidas Ultra Boost 23. How long will shipping to Canada take and are duties included in the price?', answer: null, tags: ['Canada', 'International', 'Ultra Boost'] },
  { id: 2, category: 'Returns & Exchanges', title: 'Can I return worn sneakers if they hurt my feet?', author: 'Avery L.', createdAt: 'March 3, 2026', status: 'Open — Awaiting Response', question: 'If I wear my new sneakers outside for a day and find out they hurt my feet, can I still return them to SneakerCo?', answer: null, tags: ['Returns', 'Worn items'] },
  { id: 3, category: 'Sizing & Fit', title: 'How do New Balance 550s fit compared to Air Force 1s?', author: 'Samir P.', createdAt: 'March 1, 2026', status: 'Open — Awaiting Response', question: 'I usually wear a US 10 in Nike Air Force 1 Low. Should I buy the same size in the Green New Balance 550 or go up/down?', answer: null, tags: ['Sizing', 'New Balance 550', 'Air Force 1'] },
  { id: 4, category: 'Discounts & Loyalty', title: 'Can I stack the student discount with SPRING20?', author: 'Mia R.', createdAt: 'February 27, 2026', status: 'Open — Awaiting Response', question: 'If I have a student discount code and also want to use SPRING20 on New Balance, can I stack both on the same order?', answer: null, tags: ['Student discount', 'Promo codes'] },
];

function readThreads() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(raw);
  } catch {
    return initialThreads;
  }
}

function writeThreads(threads) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(threads, null, 2));
}

// Ensure file exists on first load
try {
  fs.accessSync(DATA_FILE);
} catch {
  writeThreads(initialThreads);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        resolve({});
      }
    });
    req.on('error', reject);
  });
}

export function forumApiPlugin() {
  return {
    name: 'forum-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api/threads')) {
          next();
          return;
        }
        res.setHeader('Content-Type', 'application/json');
        try {
          if (req.method === 'GET' && (req.url === '/api/threads' || req.url.startsWith('/api/threads?'))) {
            res.end(JSON.stringify(readThreads()));
            return;
          }
          if (req.method === 'POST' && req.url === '/api/threads') {
            const body = await readBody(req);
            const threads = readThreads();
            const id = Math.max(0, ...threads.map((t) => t.id)) + 1;
            const now = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
            const newThread = {
              id,
              category: body.category || 'Customer Questions',
              title: body.title || 'Question',
              author: body.author || 'Guest',
              createdAt: now,
              status: 'Open — Awaiting Response',
              question: body.question || '',
              answer: null,
              tags: body.tags || ['Customer question'],
            };
            threads.unshift(newThread);
            writeThreads(threads);
            res.end(JSON.stringify(threads));
            return;
          }
          const match = req.url?.match(/^\/api\/threads\/(\d+)\/answer$/);
          if (req.method === 'POST' && match) {
            const body = await readBody(req);
            const answer = body?.answer?.trim();
            if (!answer) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: 'Missing answer' }));
              return;
            }
            const threadId = Number(match[1]);
            const threads = readThreads();
            const idx = threads.findIndex((t) => t.id === threadId);
            if (idx === -1) {
              res.statusCode = 404;
              res.end(JSON.stringify({ error: 'Thread not found' }));
              return;
            }
            threads[idx].answer = answer;
            threads[idx].status = 'Answered by Aria (AI Assistant)';
            writeThreads(threads);
            res.end(JSON.stringify(threads));
            return;
          }
        } catch (err) {
          res.statusCode = 500;
          res.end(JSON.stringify({ error: String(err.message) }));
          return;
        }
        next();
      });
    },
  };
}
