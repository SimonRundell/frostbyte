import { useState } from 'react';
import { CATALOGUE, TRANSFORMATION, formatMoney } from '../data/gameData.js';
import {
  survivalPoints,
  scorecardTotal,
  finalScore,
  loadBoard,
  saveBoard,
  round1Spent,
  round3Spent,
} from '../state.js';
import Icon from '../components/Icon.jsx';
import { downloadSummaryPdf } from '../report.js';

/** Medal text for the top three places (text, not colour or emoji). */
const PLACES = ['1st', '2nd', '3rd'];

/**
 * Results: combined score, leaderboard and final reflection (slide 24).
 * @param {Object} props
 * @param {Object} props.game - Game state.
 * @param {Function} props.setGame - Game state setter.
 * @param {Function} props.restart - Start a new game for the next team.
 * @returns {JSX.Element}
 */
export default function Final({ game, setGame, restart }) {
  const [board, setBoard] = useState(loadBoard);
  const total = finalScore(game);
  const owned = [
    ...CATALOGUE.filter((c) => game.round1.purchases[c.id]),
    ...TRANSFORMATION.filter((c) => game.round3.purchases[c.id]),
  ];
  const ref = game.reflection;

  /** @param {Object} patch - Reflection fields to merge. */
  const setRef = (patch) => setGame((g) => ({ ...g, reflection: { ...g.reflection, ...patch } }));

  /** Add this team's result to the leaderboard on this computer. */
  const addToBoard = () => {
    const entry = {
      team: game.team.name || 'Unnamed team',
      survival: survivalPoints(game),
      pitch: scorecardTotal(game),
      total,
      spent: round1Spent(game) + round3Spent(game),
      at: new Date().toISOString(),
    };
    const updated = [...board, entry].sort((a, b) => b.total - a.total);
    saveBoard(updated);
    setBoard(updated);
    setGame((g) => ({ ...g, savedToBoard: true }));
  };

  /** Clear every leaderboard entry after confirmation. */
  const clearBoard = () => {
    if (window.confirm('Clear the whole leaderboard? This cannot be undone.')) {
      saveBoard([]);
      setBoard([]);
    }
  };

  const leader = board[0];

  return (
    <div>
      <h1>Consultancy of the year</h1>
      <p className="lead">The boardroom verdict. Highest combined score wins.</p>

      <div className="stat-grid">
        <div className="stat">
          <div className="stat__value">{survivalPoints(game)}</div>
          <div className="stat__label">Survival points</div>
        </div>
        <div className="stat">
          <div className="stat__value">
            {scorecardTotal(game)}
            <small>/25</small>
          </div>
          <div className="stat__label">Pitch score</div>
        </div>
        <div className="stat stat--highlight">
          <div className="stat__value">{total}</div>
          <div className="stat__label">Combined score</div>
        </div>
      </div>

      <div className="btn-row btn-row--start">
        <button className="btn btn--primary" disabled={game.savedToBoard} onClick={addToBoard}>
          {game.savedToBoard ? (
            <>
              <Icon name="check" /> Added to the leaderboard
            </>
          ) : (
            <>
              <Icon name="trophy" /> Add {game.team.name || 'team'} to the leaderboard
            </>
          )}
        </button>
        <button className="btn" onClick={() => downloadSummaryPdf(game)}>
          <Icon name="printer" /> Download summary report (PDF)
        </button>
      </div>
      <p className="muted">
        The PDF includes every round’s outcomes, your pitch assessment and your exit ticket, ready to send to your
        teacher.
      </p>

      <section className="panel" aria-labelledby="board-title">
        <h2 id="board-title">Leaderboard</h2>
        {board.length === 0 ? (
          <p className="muted">No teams yet. Each team adds its score here when it finishes on this computer.</p>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <caption className="visually-hidden">Leaderboard, highest combined score first</caption>
              <thead>
                <tr>
                  <th scope="col">Place</th>
                  <th scope="col">Team</th>
                  <th scope="col">Survival</th>
                  <th scope="col">Pitch</th>
                  <th scope="col">Total</th>
                  <th scope="col">Spent</th>
                </tr>
              </thead>
              <tbody>
                {board.map((e, i) => (
                  <tr key={e.at + i} className={i === 0 ? 'table__row--winner' : undefined}>
                    <td>{PLACES[i] || `${i + 1}th`}</td>
                    <td>{e.team}</td>
                    <td>{e.survival}</td>
                    <td>{e.pitch}</td>
                    <td><strong>{e.total}</strong></td>
                    <td>{formatMoney(e.spent)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {leader && (
          <p className="winner-line">
            <Icon name="trophy" /> Consultancy of the year: <strong>{leader.team}</strong>
          </p>
        )}
      </section>

      <section className="panel" aria-labelledby="reflect-title">
        <h2 id="reflect-title">Final reflection</h2>
        <label className="field">
          <span className="field__label">What was your most valuable investment?</span>
          <select className="field__input" value={ref.mostValuable} onChange={(e) => setRef({ mostValuable: e.target.value })}>
            <option value="">Choose…</option>
            {owned.map((o) => (
              <option key={o.id} value={o.name}>{o.name}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field__label">What would you change if you could start again?</span>
          <textarea className="field__input" rows={3} value={ref.change} onChange={(e) => setRef({ change: e.target.value })} />
        </label>
      </section>

      <div className="btn-row">
        <button className="btn btn--danger btn-row__spacer" onClick={clearBoard} disabled={board.length === 0}>
          Clear leaderboard
        </button>
        <button className="btn" onClick={restart}>
          Next team: new game <Icon name="arrow" />
        </button>
      </div>
    </div>
  );
}
