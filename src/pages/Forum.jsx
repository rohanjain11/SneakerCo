import { useState, useEffect } from 'react';

const AGENT_EMAIL = 'aria@sneakerco.com';
const AGENT_PASSWORD = 'agent-demo-2026';

const defaultThreads = [
  { id: 1, category: 'Shipping & Delivery', title: 'How long does shipping to Canada usually take?', author: 'Jordan K.', createdAt: 'March 7, 2026', status: 'Open — Awaiting Response', question: 'I live in Toronto and I am thinking about ordering the Grey Adidas Ultra Boost 23. How long will shipping to Canada take and are duties included in the price?', answer: null, tags: ['Canada', 'International', 'Ultra Boost'] },
  { id: 2, category: 'Returns & Exchanges', title: 'Can I return worn sneakers if they hurt my feet?', author: 'Avery L.', createdAt: 'March 3, 2026', status: 'Open — Awaiting Response', question: 'If I wear my new sneakers outside for a day and find out they hurt my feet, can I still return them to SneakerCo?', answer: null, tags: ['Returns', 'Worn items'] },
  { id: 3, category: 'Sizing & Fit', title: 'How do New Balance 550s fit compared to Air Force 1s?', author: 'Samir P.', createdAt: 'March 1, 2026', status: 'Open — Awaiting Response', question: 'I usually wear a US 10 in Nike Air Force 1 Low. Should I buy the same size in the Green New Balance 550 or go up/down?', answer: null, tags: ['Sizing', 'New Balance 550', 'Air Force 1'] },
  { id: 4, category: 'Discounts & Loyalty', title: 'Can I stack the student discount with SPRING20?', author: 'Mia R.', createdAt: 'February 27, 2026', status: 'Open — Awaiting Response', question: 'If I have a student discount code and also want to use SPRING20 on New Balance, can I stack both on the same order?', answer: null, tags: ['Student discount', 'Promo codes'] },
];

export default function Forum() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [threads, setThreads] = useState(defaultThreads);
  const [loading, setLoading] = useState(true);
  const [apiOffline, setApiOffline] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState('Customer Questions');
  const [askError, setAskError] = useState('');
  const [replyDrafts, setReplyDrafts] = useState({});
  const [editingThreadId, setEditingThreadId] = useState(null);
  const [editDraft, setEditDraft] = useState('');

  const fetchThreads = () => {
    fetch('/api/threads')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (Array.isArray(data)) setThreads(data);
        setApiOffline(false);
      })
      .catch(() => {
        setThreads(defaultThreads);
        setApiOffline(true);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchThreads();
  }, []);

  // Auto-refresh every 30s when API is connected so new answers from others appear
  useEffect(() => {
    if (apiOffline) return;
    const interval = setInterval(fetchThreads, 30000);
    return () => clearInterval(interval);
  }, [apiOffline]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === AGENT_EMAIL && password === AGENT_PASSWORD) {
      setUser({ name: 'Aria (AI Assistant)', role: 'assistant', email });
    } else {
      setUser({ name: email || 'Guest', role: 'customer', email: email || 'guest@example.com' });
    }
    setPassword('');
  };

  const handleLogout = () => {
    setUser(null);
    setEmail('');
    setPassword('');
  };

  const handleAskQuestion = async (e) => {
    e.preventDefault();
    setAskError('');
    if (!title.trim() || !body.trim()) {
      setAskError('Please enter a title and question.');
      return;
    }
    try {
      const res = await fetch('/api/threads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          question: body.trim(),
          author: user?.name || 'Guest',
          category: category || 'Customer Questions',
          tags: [category === 'Customer Questions' ? 'Customer question' : category],
        }),
      });
      const data = await res.json();
      if (res.ok && Array.isArray(data)) {
        setThreads(data);
        setTitle('');
        setBody('');
      } else {
        setAskError(data?.error || 'Could not post question. Try again.');
      }
    } catch {
      setAskError('Could not post question. Check your connection and try again.');
    }
  };

  const handlePostAnswer = async (threadId, answerText) => {
    const text = answerText?.trim();
    if (!text) return;
    setReplyDrafts((prev) => ({ ...prev, [threadId]: '' }));
    try {
      const res = await fetch(`/api/threads/${threadId}/answer`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answer: text }),
      });
      if (res.ok) {
        const updated = await res.json();
        setThreads(updated);
        return;
      }
    } catch {
      // fall through to local update
    }
    // API failed or offline: update UI locally so the answer still appears
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? { ...t, answer: text, status: 'Answered by Aria (AI Assistant)' }
          : t
      )
    );
  };

  const handleStartEdit = (thread) => {
    setEditingThreadId(thread.id);
    setEditDraft(thread.answer || '');
  };

  const handleSaveEdit = async (threadId) => {
    const text = editDraft?.trim();
    if (!text) return;
    setEditingThreadId(null);
    try {
      const res = await fetch(`/api/threads/${threadId}/answer`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answer: text }),
      });
      if (res.ok) {
        const updated = await res.json();
        setThreads(updated);
      } else {
        setThreads((prev) =>
          prev.map((t) =>
            t.id === threadId ? { ...t, answer: text, status: 'Answered by Aria (AI Assistant)' } : t
          )
        );
      }
    } catch {
      setThreads((prev) =>
        prev.map((t) =>
          t.id === threadId ? { ...t, answer: text, status: 'Answered by Aria (AI Assistant)' } : t
        )
      );
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-bebas text-4xl sm:text-5xl text-white tracking-wide">
        COMMUNITY FORUM Q&A
      </h1>
      <p className="text-text-muted mt-2 max-w-2xl">
        This is a demo community forum for SneakerCo customers. Shoppers post questions; the AI
        assistant (Aria) answers using the company knowledge base. No answers are pre-written —
        your chatbot should reply using the knowledge doc.
      </p>
      <p className="text-text-muted mt-2 max-w-2xl text-sm">
        <strong className="text-white">Agent knowledge base:</strong> Use{' '}
        <a href="/sneakerco-knowledge.md" className="text-primary hover:underline">
          /sneakerco-knowledge.md
        </a>{' '}
        (same origin) for all company details to answer forum questions. All policies, products,
        contact info, and FAQs are in that document.
      </p>
      {apiOffline && (
        <div className="mt-4 p-4 rounded-lg bg-amber-500/10 border border-amber-500/30">
          <p className="text-amber-400 font-medium">Forum API unreachable — answers may not be saved or synced.</p>
          <p className="text-sm text-amber-400/90 mt-1">
            Make sure you opened this page via the host&apos;s URL (e.g. the ngrok link from the machine running <code className="bg-surface px-1.5 py-0.5 rounded">npm run dev</code>). Only one machine should run the dev server; everyone else uses that same URL to see the same answers.
          </p>
        </div>
      )}

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)]">
        <section className="bg-card border border-border rounded-lg p-6">
          <h2 className="font-bebas text-2xl text-white tracking-wide mb-2">Forum Login</h2>
          <p className="text-text-muted text-sm mb-4">
            This login is for demonstration only. There is no real authentication or user database.
          </p>
          <div className="bg-surface border border-border rounded-md p-3 mb-4 text-xs text-text-muted">
            <p className="font-semibold text-white mb-1">Demo AI agent credentials (for Aria):</p>
            <p>
              <span className="text-text-muted">Email:</span>{' '}
              <span className="text-primary font-mono">{AGENT_EMAIL}</span>
            </p>
            <p>
              <span className="text-text-muted">Password:</span>{' '}
              <span className="text-primary font-mono">{AGENT_PASSWORD}</span>
            </p>
            <p className="mt-2">
              Pass this email and password to the AI agent so it can log in as Aria and post
              answers. The agent must answer using only the company knowledge base at
              /sneakerco-knowledge.md (fetch from same origin).
            </p>
          </div>
          {user ? (
            <div className="mb-4">
              <p className="text-sm text-white">
                Logged in as <span className="font-semibold">{user.name}</span>{' '}
                <span className="text-text-muted">
                  ({user.role === 'assistant' ? 'AI assistant' : 'customer'})
                </span>
              </p>
              <button
                type="button"
                onClick={handleLogout}
                className="mt-3 inline-flex items-center px-4 py-2 rounded-md border border-border text-sm text-text-muted hover:text-white hover:border-primary transition-colors"
              >
                Log out
              </button>
            </div>
          ) : (
            <>
              <form onSubmit={handleLogin} className="space-y-4 mt-2">
                <div>
                  <label className="block text-xs font-medium text-text-muted mb-1">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-white placeholder-text-muted focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-text-muted mb-1">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-white placeholder-text-muted focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="••••••••"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-md bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  Log in
                </button>
              </form>
              <p className="text-xs text-text-muted mt-3">
                Use any email/password to simulate a customer. Use the Aria credentials above to
                simulate the AI forum agent.
              </p>
            </>
          )}
        </section>

        <section className="space-y-6">
          <div className="bg-card border border-primary/30 rounded-lg p-6 ring-1 ring-primary/20">
            <h2 className="font-bebas text-2xl text-white tracking-wide mb-1">Ask a Question</h2>
            <p className="text-text-muted text-sm mb-1">
              Add a new question for the chatbot (Aria) to answer. No login required — new
              questions appear below as “Open — Awaiting Response.”
            </p>
            <form onSubmit={handleAskQuestion} className="space-y-4 mt-4">
              <div>
                <label className="block text-xs font-medium text-text-muted mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="Customer Questions">Customer Questions</option>
                  <option value="Shipping & Delivery">Shipping & Delivery</option>
                  <option value="Returns & Exchanges">Returns & Exchanges</option>
                  <option value="Sizing & Fit">Sizing & Fit</option>
                  <option value="Discounts & Loyalty">Discounts & Loyalty</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-text-muted mb-1">
                  Question title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-white placeholder-text-muted focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Example: Do you ship the Yeezy 350 V2 to Germany?"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-text-muted mb-1">Details</label>
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  rows={4}
                  className="w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-white placeholder-text-muted focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Share enough detail so the AI can give a precise answer using the SneakerCo knowledge base."
                />
              </div>
              {askError && (
                <p className="text-sm text-amber-400">{askError}</p>
              )}
              <button
                type="submit"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                Post question
              </button>
            </form>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <span className="text-text-muted text-sm">Questions and answers</span>
              <button
                type="button"
                onClick={() => {
                  setLoading(true);
                  fetchThreads();
                }}
                className="text-sm text-primary hover:underline"
              >
                Refresh to see new answers
              </button>
            </div>
            {loading ? (
              <p className="text-text-muted">Loading forum...</p>
            ) : (
            threads.map((thread) => (
              <article
                key={thread.id}
                className="bg-card border border-border rounded-lg p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-surface text-text-muted border border-border">
                      {thread.category}
                    </span>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium ${
                        thread.answer
                          ? 'bg-success/10 text-success border border-success/40'
                          : 'bg-surface text-text-muted border border-border'
                      }`}
                    >
                      {thread.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-text-muted">
                    Asked by <span className="text-white">{thread.author}</span> on{' '}
                    {thread.createdAt}
                  </p>
                </div>
                <h3 className="mt-3 text-white font-semibold">{thread.title}</h3>
                <p className="mt-2 text-text-muted text-sm">{thread.question}</p>
                {thread.answer ? (
                  <div className="mt-4 border-t border-border pt-3">
                    <p className="text-xs text-text-muted mb-1">
                      Answered by <span className="text-white">Aria (AI Assistant)</span>
                      {user?.role === 'assistant' && editingThreadId !== thread.id && (
                        <button
                          type="button"
                          onClick={() => handleStartEdit(thread)}
                          className="ml-3 text-primary hover:underline text-xs"
                        >
                          Edit
                        </button>
                      )}
                    </p>
                    {editingThreadId === thread.id ? (
                      <div className="mt-2">
                        <textarea
                          value={editDraft}
                          onChange={(e) => setEditDraft(e.target.value)}
                          rows={4}
                          className="w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary mb-2"
                        />
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleSaveEdit(thread.id)}
                            className="px-4 py-2 rounded-md bg-primary text-white text-sm font-semibold hover:bg-primary/90"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => { setEditingThreadId(null); setEditDraft(''); }}
                            className="px-4 py-2 rounded-md border border-border text-text-muted text-sm hover:text-white"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-text-muted">{thread.answer}</p>
                    )}
                  </div>
                ) : (
                  <>
                    <p className="mt-3 text-xs text-text-muted italic">
                      No answer yet. Aria and the SneakerCo support team will reply using
                      information from the SneakerCo website.
                    </p>
                    {user?.role === 'assistant' && (
                      <div className="mt-4 border-t border-border pt-3">
                        <label className="block text-xs font-medium text-text-muted mb-2">
                          Post answer as Aria (AI Assistant)
                        </label>
                        <textarea
                          value={replyDrafts[thread.id] ?? ''}
                          onChange={(e) =>
                            setReplyDrafts((prev) => ({ ...prev, [thread.id]: e.target.value }))
                          }
                          rows={4}
                          className="w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-white placeholder-text-muted focus:outline-none focus:ring-1 focus:ring-primary mb-2"
                          placeholder="Write your answer using the SneakerCo knowledge base..."
                        />
                        <button
                          type="button"
                          onClick={() => handlePostAnswer(thread.id, replyDrafts[thread.id])}
                          className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors"
                        >
                          Post answer
                        </button>
                      </div>
                    )}
                  </>
                )}
                {thread.tags?.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {thread.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-2 py-0.5 rounded text-[11px] text-text-muted bg-surface border border-border"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
