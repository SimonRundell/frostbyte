import { useEffect } from 'react';
import { SCORECARD } from '../data/gameData.js';
import { autoScorecard, scorecardTotal, survivalPoints } from '../state.js';
import Icon from '../components/Icon.jsx';

/**
 * Judging scorecard: five criteria out of 5, marked automatically from the
 * team's own data (budget use, survival points, investments, explanations)
 * so a self-directed team does not need a teacher to score a live pitch.
 * @param {Object} props
 * @param {Object} props.game - Game state.
 * @param {Function} props.setGame - Game state setter.
 * @param {Function} props.next - Go to the next stage.
 * @returns {JSX.Element}
 */
export default function Scorecard({ game, setGame, next }) {
  const breakdown = autoScorecard(game);

  // Write the computed scores into game state once, so they are saved and
  // included in the summary report.
  useEffect(() => {
    const scored = Object.fromEntries(SCORECARD.map((c) => [c.id, breakdown[c.id].score]));
    const unchanged = SCORECARD.every((c) => game.scorecard[c.id] === scored[c.id]);
    if (!unchanged) setGame((g) => ({ ...g, scorecard: scored }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const total = scorecardTotal(game);
  const survival = survivalPoints(game);

  return (
    <div>
      <h1>Pitch assessment</h1>
      <p className="lead">
        Marked automatically from your own decisions and explanations, using the same evidence as your pitch notes.
      </p>

      <section className="panel" aria-labelledby="score-title">
        <h2 id="score-title">Pitch scores</h2>
        {SCORECARD.map((c) => {
          const b = breakdown[c.id];
          return (
            <div key={c.id} className="score-row score-row--auto">
              <div>
                <span className="score-row__label">{c.label}</span>
                <p className="muted">{b.reason}</p>
              </div>
              <strong>{b.score} / 5</strong>
            </div>
          );
        })}
        <div className="score-total">
          Pitch score: <strong>{total}</strong> / 25
        </div>
      </section>

      <section className="panel" aria-label="Combined score">
        <div className="sum-line">
          <span>Survival points</span>
          <strong>{survival}</strong>
        </div>
        <div className="sum-line">
          <span>+ Pitch score</span>
          <strong>{total}</strong>
        </div>
        <div className="sum-line sum-line--total">
          <span>Combined score</span>
          <strong>{survival + total}</strong>
        </div>
      </section>

      <div className="btn-row">
        <button className="btn btn--primary" onClick={next}>
          Exit ticket <Icon name="arrow" />
        </button>
      </div>
    </div>
  );
}
