import { useState } from 'react';
import { STARTER_BUSINESSES, BUSINESS_FUNCTIONS } from '../data/gameData.js';
import Icon from '../components/Icon.jsx';
import Validation from '../components/Validation.jsx';

/**
 * Starter activity: "24 hours offline" (slide 3).
 * @param {Object} props
 * @param {Object} props.game - Game state.
 * @param {Function} props.setGame - Game state setter.
 * @param {Function} props.next - Go to the next stage.
 * @returns {JSX.Element}
 */
export default function Starter({ game, setGame, next }) {
  const s = game.starter;
  const [showIdeas, setShowIdeas] = useState(false);

  /** @param {Object} patch - Fields to merge into the starter state. */
  const set = (patch) => setGame((g) => ({ ...g, starter: { ...g.starter, ...patch } }));

  /**
   * @param {number} i - Consequence index.
   * @param {string} v - New text.
   */
  const setConsequence = (i, v) => set({ consequences: s.consequences.map((c, j) => (j === i ? v : c)) });

  const business = STARTER_BUSINESSES.find((b) => b.id === s.business);
  const missing = [];
  if (!business) missing.push('choose a business');
  s.consequences.forEach((c, i) => !c.trim() && business && missing.push(`consequence ${i + 1}`));
  if (business && !s.func) missing.push('an affected business function');
  if (business && !s.serious.trim()) missing.push('your most serious consequence');

  return (
    <div>
      <h1>Starter: 24 hours offline</h1>
      <p className="lead">What happens if <strong>all</strong> digital systems stop working?</p>

      <section className="panel" aria-labelledby="starter-business">
        <h2 id="starter-business">1. Choose a business</h2>
        <div className="option-grid">
          {STARTER_BUSINESSES.map((b) => (
            <button
              key={b.id}
              aria-pressed={s.business === b.id}
              className={'option-card' + (s.business === b.id ? ' option-card--selected' : '')}
              onClick={() => set({ business: b.id })}
            >
              <span className="option-card__head">
                {b.name}
                <span className="option-card__check"><Icon name="check" /></span>
              </span>
            </button>
          ))}
        </div>
      </section>

      {business && (
        <>
          <section className="panel" aria-labelledby="starter-consequences">
            <h2 id="starter-consequences">2. Three consequences for the {business.name.toLowerCase()}</h2>
            {s.consequences.map((c, i) => (
              <label key={i} className="field">
                <span className="field__label">Consequence {i + 1}</span>
                <input
                  className="field__input"
                  value={c}
                  onChange={(e) => setConsequence(i, e.target.value)}
                  placeholder="What goes wrong?"
                />
              </label>
            ))}
            <label className="field">
              <span className="field__label">One affected business function</span>
              <select className="field__input" value={s.func} onChange={(e) => set({ func: e.target.value })}>
                <option value="">Choose a function…</option>
                {BUSINESS_FUNCTIONS.map((f) => (
                  <option key={f}>{f}</option>
                ))}
              </select>
            </label>

            <button className="btn" onClick={() => setShowIdeas((v) => !v)} aria-expanded={showIdeas}>
              <Icon name="info" /> {showIdeas ? 'Hide' : 'Stuck? Show'} example consequences
            </button>
            {showIdeas && (
              <ul className="plain-list">
                {business.examples.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            )}
          </section>

          <section className="panel">
            <label className="field">
              <span className="field__label">3. Your most serious consequence, and why</span>
              <textarea
                className="field__input"
                rows={3}
                value={s.serious}
                onChange={(e) => set({ serious: e.target.value })}
                placeholder="The most serious consequence is… because…"
              />
            </label>
            <p className="muted">
              This goes into your team’s summary report at the end, ready to share with the class and send to your
              teacher.
            </p>
          </section>
        </>
      )}

      <div className="btn-row">
        <Validation missing={missing} />
        <button className="btn btn--primary" disabled={missing.length > 0} onClick={next}>
          Meet the client <Icon name="arrow" />
        </button>
      </div>
    </div>
  );
}
