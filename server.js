import express from 'express';
import cors from 'cors';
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

// Create forum.json on startup so answers persist from first run
try {
  fs.accessSync(DATA_FILE);
} catch {
  writeThreads(initialThreads);
  console.log('Created data/forum.json with default questions');
}

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/threads', (req, res) => {
  res.json(readThreads());
});

app.post('/api/threads', (req, res) => {
  const threads = readThreads();
  const id = Math.max(0, ...threads.map((t) => t.id)) + 1;
  const now = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const newThread = {
    id,
    category: req.body.category || 'Customer Questions',
    title: req.body.title || 'Question',
    author: req.body.author || 'Guest',
    createdAt: now,
    status: 'Open — Awaiting Response',
    question: req.body.question || '',
    answer: null,
    tags: req.body.tags || ['Customer question'],
  };
  threads.unshift(newThread);
  writeThreads(threads);
  res.json(threads);
});

app.post('/api/threads/:id/answer', (req, res) => {
  const id = Number(req.params.id);
  const answer = req.body?.answer?.trim();
  if (!answer) return res.status(400).json({ error: 'Missing answer' });
  const threads = readThreads();
  const idx = threads.findIndex((t) => t.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Thread not found' });
  threads[idx].answer = answer;
  threads[idx].status = 'Answered by Aria (AI Assistant)';
  writeThreads(threads);
  res.json(threads);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Forum API on http://localhost:${PORT}`));
