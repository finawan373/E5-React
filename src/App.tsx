import { useState, useEffect } from 'react';
import { gigs, type Day } from './data';

type DayFilter = 'All' | Day;

export default function App() {
  // 1. Filter states
  const [dayFilter, setDayFilter] = useState<DayFilter>('All');
  const [onlyStarred, setOnlyStarred] = useState<boolean>(false);

  // 2. Persistent Starred Gigs (loads from localStorage)
  const [starredIds, setStarredIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('pohjanpiha_starred');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('pohjanpiha_starred', JSON.stringify(starredIds));
  }, [starredIds]);

  const toggleStar = (id: string) => {
    setStarredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Apply filters to gigs
  const shownGigs = gigs.filter((gig) => {
    const matchesDay = dayFilter === 'All' || gig.day === dayFilter;
    const matchesStar = !onlyStarred || starredIds.includes(gig.id);
    return matchesDay && matchesStar;
  });

  // 3. Contact / Accessibility Question Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [question, setQuestion] = useState('');
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [isReady, setIsReady] = useState(false);

  const handleQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: string[] = [];

    if (!name.trim()) errors.push('Please enter your name.');
    if (!email.trim() || !email.includes('@')) {
      errors.push('Please enter a valid email address.');
    }
    if (question.trim().length < 10) {
      errors.push('Please write a question (at least 10 characters).');
    }

    if (errors.length > 0) {
      setFormErrors(errors);
      setIsReady(false);
    } else {
      setFormErrors([]);
      setIsReady(true);
    }
  };

  return (
    <>
      <header className="site-header">
        <p className="logo">
          <a href="#top">POHJANPIHA</a>
        </p>
        <nav aria-label="Main">
          <ul>
            <li><a href="#schedule">Schedule</a></li>
            <li><a href="#faq-form">Ask Us</a></li>
            <li>
              <a
                href="https://lippu.fi"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tickets"
              >
                Buy Tickets ↗
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <p className="eyebrow">JULY · ALAVUS · BY THE LAKE</p>
          <h1>POHJANPIHA FESTIVAL</h1>
          <p className="lead">
            Two days of live music across three stages on an old farmyard in Alavus.
          </p>
          <a
            href="https://lippu.fi"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Buy Tickets at Lippu.fi ↗
          </a>
        </section>

        <section id="schedule" aria-labelledby="schedule-title" className="section">
          <div className="section-header">
            <h2 id="schedule-title">Lineup & Schedule</h2>
            <p>Star your favorite gigs to save your personal plan—even offline or after reloading.</p>
          </div>

          {/* Filter Bar */}
          <div className="filter-bar" role="group" aria-label="Schedule filters">
            <div className="day-filters">
              {(['All', 'Friday', 'Saturday'] as DayFilter[]).map((day) => (
                <button
                  key={day}
                  type="button"
                  className={dayFilter === day ? 'filter-btn active' : 'filter-btn'}
                  onClick={() => setDayFilter(day)}
                >
                  {day}
                </button>
              ))}
            </div>

            <button
              type="button"
              className={onlyStarred ? 'filter-btn starred-toggle active' : 'filter-btn starred-toggle'}
              onClick={() => setOnlyStarred((prev) => !prev)}
              aria-pressed={onlyStarred}
            >
              ★ Starred Only ({starredIds.length})
            </button>
          </div>

          {/* Gig List */}
          {shownGigs.length === 0 ? (
            <p className="empty-state">
              No gigs match your filter. Try showing all days or starring some artists!
            </p>
          ) : (
            <ul className="gig-grid">
              {shownGigs.map((gig) => {
                const isStarred = starredIds.includes(gig.id);
                return (
                  <li key={gig.id} className="gig-card">
                    <div className="gig-meta">
                      <span className="badge">{gig.day} · {gig.time}</span>
                      <span className="stage">{gig.stage}</span>
                    </div>
                    <h3>{gig.artist}</h3>
                    <p className="genre">{gig.genre}</p>
                    <button
                      type="button"
                      onClick={() => toggleStar(gig.id)}
                      className={isStarred ? 'star-btn starred' : 'star-btn'}
                      aria-pressed={isStarred}
                    >
                      {isStarred ? '★ Starred' : '☆ Star Gig'}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section id="faq-form" aria-labelledby="form-title" className="section">
          <h2 id="form-title">Questions & Accessibility</h2>
          <p>
            Wondering about farmyard terrain, accessible routes, or lake facilities? Draft your question below.
          </p>

          <form onSubmit={handleQuestionSubmit} noValidate className="question-form">
            <div className="field">
              <label htmlFor="visitor-name">Your Name</label>
              <input
                id="visitor-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setIsReady(false);
                }}
                placeholder="e.g. Matti Meikäläinen"
              />
            </div>

            <div className="field">
              <label htmlFor="visitor-email">Your Email</label>
              <input
                id="visitor-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setIsReady(false);
                }}
                placeholder="matti@example.fi"
              />
            </div>

            <div className="field">
              <label htmlFor="visitor-question">Your Question</label>
              <textarea
                id="visitor-question"
                rows={4}
                value={question}
                onChange={(e) => {
                  setQuestion(e.target.value);
                  setIsReady(false);
                }}
                placeholder="Ask about accessibility, parking, or the festival area..."
              />
            </div>

            {formErrors.length > 0 && (
              <div className="alert error" role="alert">
                <strong>Please fix the following mistakes:</strong>
                <ul>
                  {formErrors.map((err, idx) => (
                    <li key={idx}>{err}</li>
                  ))}
                </ul>
              </div>
            )}

            {isReady && (
              <div className="alert success" role="status">
                <strong>Your question is ready!</strong> Thank you, {name}. Everything looks valid and is ready to be sent to our team.
              </div>
            )}

            <button type="submit" className="btn-primary">
              Check & Prepare Question
            </button>
          </form>
        </section>
      </main>

      <footer>
        <p>Pohjanpiha Festival · Alavus · Built for fast mobile access.</p>
      </footer>
    </>
  );
}

