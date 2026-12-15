import { useEffect, useState } from 'react';
import { formatMoney } from '../data/gameData.js';
import { catalogueItem, transformItem, incident, round1Spent, round3Spent, survivalPoints } from '../state.js';
import Icon from '../components/Icon.jsx';

const PITCH_SECONDS = 120;

/**
 * Two-minute pitch countdown with start/pause and reset.
 * @returns {JSX.Element}
 */
function Timer() {
  const [left, setLeft] = useState(PITCH_SECONDS);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined;
    const t = setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000);
    return () => clearInterval(t);
  }, [running]);

  useEffect(() => {
    if (left === 0) setRunning(false);
  }, [left]);

  const mm = Math.floor(left / 60);
  const ss = String(left % 60).padStart(2, '0');
  let cls = 'timer__display';
  if (left === 0) cls += ' timer__display--done';
  else if (left <= 20) cls += ' timer__display--warn';

  return (
    <section className="panel timer" aria-label="Pitch timer">
      <p className="muted">Optional: use this if you are presenting live to the class.</p>
      <div className={cls} role="timer" aria-live={left === 0 || left === 20 ? 'assertive' : 'off'}>
        {left === 0 ? 'Time’s up!' : `${mm}:${ss}`}
      </div>
      <div className="btn-row">
        <button className="btn btn--primary" onClick={() => setRunning((r) => !r)} disabled={left === 0}>
          <Icon name={running ? 'pause' : 'play'} />
          {running ? 'Pause' : left === PITCH_SECONDS ? 'Start 2-minute pitch' : 'Resume'}
        </button>
        <button
          className="btn"
          onClick={() => {
            setRunning(false);
            setLeft(PITCH_SECONDS);
          }}
        >
          <Icon name="reset" /> Reset
        </button>
      </div>
    </section>
  );
}

/**
 * Dragons' Den pitch: timer plus notes built from the team's answers (slide 20).
 * @param {Object} props
 * @param {Object} props.game - Game state.
 * @param {Function} props.next - Go to the next stage.
 * @returns {JSX.Element}
 */
export default function Pitch({ game, next }) {
  const r1 = Object.entries(game.round1.purchases);
  const r3 = Object.entries(game.round3.purchases);
  const notBought = game.round1.notBought;

  return (
    <div>
      <h1>Pitch your strategy</h1>
      <p className="lead">
        Here is your pitch, built from your own decisions. Present it to the class if you can, or submit it as your
        written record — it is marked automatically either way.
      </p>

      <Timer />

      <div className="pitch-grid">
        <section className="panel" aria-labelledby="pitch-1">
          <h2 id="pitch-1">1. What did you buy and why?</h2>
          <p className="muted">Round 1 total: {formatMoney(round1Spent(game))}</p>
          <ul className="notes">
            {r1.map(([id, p]) => (
              <li key={id}>
                <strong>{catalogueItem(id).name}</strong> for {p.func.toLowerCase()}: {p.value}. Reduces the risk of{' '}
                {p.risk}.
              </li>
            ))}
          </ul>
          {notBought.id && (
            <p>
              We did not buy <strong>{catalogueItem(notBought.id).name}</strong>: {notBought.reason}
            </p>
          )}
        </section>

        <section className="panel" aria-labelledby="pitch-2">
          <h2 id="pitch-2">2. How did you respond to the disasters?</h2>
          <p className="muted">Survival points: {survivalPoints(game)}</p>
          <ul className="notes">
            {game.round2.incidentIds.map((id) => (
              <li key={id}>
                <strong>{incident(id).name}:</strong> {game.round2.responses[id]?.explanation}
              </li>
            ))}
          </ul>
        </section>

        <section className="panel" aria-labelledby="pitch-3">
          <h2 id="pitch-3">3. How will your transformation add value?</h2>
          <p className="muted">Round 3 total: {formatMoney(round3Spent(game))}</p>
          <ul className="notes">
            {r3.map(([id, p]) => (
              <li key={id}>
                <strong>{transformItem(id).name}:</strong> {p.benefit}
              </li>
            ))}
          </ul>
        </section>

        <section className="panel" aria-labelledby="pitch-4">
          <h2 id="pitch-4">4. How will you measure success?</h2>
          <ul className="notes">
            {r3.map(([id, p]) => (
              <li key={id}>
                <strong>{p.kpi.name}</strong>: from {p.kpi.baseline} to {p.kpi.target}, measured using{' '}
                {p.kpi.method.charAt(0).toLowerCase() + p.kpi.method.slice(1)}.
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="btn-row">
        <button className="btn" onClick={next}>
          Go to judging <Icon name="arrow" />
        </button>
      </div>
    </div>
  );
}
