import { useEffect, useRef, useState } from 'react';
import { STAGES, ROUND1_BUDGET, ROUND3_BUDGET, formatMoney } from './data/gameData.js';
import {
  loadGame,
  saveGame,
  newGame,
  round1Spent,
  round3Spent,
  survivalPoints,
  prefersReducedMotion,
} from './state.js';
import CMFloatAd from './cmFloatAd.jsx';
import Footer from './components/Footer.jsx';
import Title from './stages/Title.jsx';
import Starter from './stages/Starter.jsx';
import Brief from './stages/Brief.jsx';
import Team from './stages/Team.jsx';
import Round1 from './stages/Round1.jsx';
import Round2 from './stages/Round2.jsx';
import Round3 from './stages/Round3.jsx';
import Pitch from './stages/Pitch.jsx';
import Scorecard from './stages/Scorecard.jsx';
import ExitTicket from './stages/ExitTicket.jsx';
import Final from './stages/Final.jsx';

/** Screen component for each stage id. */
const SCREENS = {
  title: Title,
  starter: Starter,
  brief: Brief,
  team: Team,
  round1: Round1,
  round2: Round2,
  round3: Round3,
  pitch: Pitch,
  scorecard: Scorecard,
  exit: ExitTicket,
  final: Final,
};

/** Index of the Round 3 stage, where the header switches to the investor fund. */
const ROUND3_INDEX = STAGES.findIndex((s) => s.id === 'round3');
/** Index of the Round 1 stage, from which the header shows the budget. */
const ROUND1_INDEX = STAGES.findIndex((s) => s.id === 'round1');

/**
 * Header status: team name, budget and survival points.
 * @param {Object} props
 * @param {Object} props.game - Game state.
 * @returns {JSX.Element|null}
 */
function Hud({ game }) {
  if (game.stage < ROUND1_INDEX) return null;
  let budget = null;
  if (game.stage < ROUND3_INDEX) {
    budget = { label: 'Budget left', value: ROUND1_BUDGET - round1Spent(game) };
  } else if (game.stage === ROUND3_INDEX) {
    budget = { label: 'Investor fund left', value: ROUND3_BUDGET - round3Spent(game) };
  }
  return (
    <div className="hud" aria-label="Team status">
      {game.team.name && (
        <div className="hud__item hud__item--team">
          <span className="hud__label">Team</span>
          <span className="hud__value">{game.team.name}</span>
        </div>
      )}
      {budget && (
        <div className="hud__item">
          <span className="hud__label">{budget.label}</span>
          <span className="hud__value">{formatMoney(budget.value)}</span>
        </div>
      )}
      {game.round2.started && (
        <div className="hud__item">
          <span className="hud__label">Survival points</span>
          <span className="hud__value">{survivalPoints(game)}</span>
        </div>
      )}
    </div>
  );
}

/**
 * Root component: app shell, stage navigation and the current screen.
 * @returns {JSX.Element}
 */
export default function App() {
  const [game, setGame] = useState(loadGame);
  const headingRef = useRef(null);

  useEffect(() => saveGame(game), [game]);

  // Move focus to the new screen so keyboard and screen-reader users land at the top.
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [game.stage]);

  /**
   * Jump to a stage and record the furthest stage reached.
   * @param {number} i - Stage index.
   */
  const goTo = (i) => {
    setGame((g) => ({ ...g, stage: i, maxStage: Math.max(g.maxStage, i) }));
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  /** Advance to the next stage. */
  const next = () => goTo(game.stage + 1);

  /** Clear the current team's game after confirmation (the leaderboard is kept). */
  const restart = () => {
    if (window.confirm('Start a new game? This team’s progress will be cleared. The leaderboard is kept.')) {
      setGame(newGame());
    }
  };

  const stage = STAGES[game.stage];
  const Screen = SCREENS[stage.id];

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__inner">
          <button className="brand" onClick={() => goTo(0)} aria-label="FrostByte Adventures: back to the start">
            <img className="brand__logo" src={import.meta.env.BASE_URL + 'favicon.png'} alt="" width="40" height="40" />
            <span>
              <span className="brand__name">FROSTBYTE ADVENTURES</span>
              <span className="brand__sub">The Business Survival Challenge</span>
            </span>
          </button>
          <Hud game={game} />
          <button className="btn btn--danger" onClick={restart}>New game</button>
        </div>
      </header>

      <nav className="stepper" aria-label="Session stages">
        {STAGES.map((s, i) => {
          const done = i < game.maxStage && i !== game.stage;
          let cls = 'stepper__item';
          if (i === game.stage) cls += ' stepper__item--current';
          else if (done) cls += ' stepper__item--done';
          return (
            <button
              key={s.id}
              className={cls}
              disabled={i > game.maxStage}
              aria-current={i === game.stage ? 'step' : undefined}
              onClick={() => goTo(i)}
            >
              <span className="stepper__num" aria-hidden="true">{done ? '✓' : i + 1}</span>
              <span>{s.label}</span>
              {done && <span className="visually-hidden">(visited)</span>}
            </button>
          );
        })}
      </nav>

      <main className="page" key={stage.id} ref={headingRef} tabIndex={-1} aria-label={stage.label}>
        {stage.time && (
          <div className="eyebrow">
            {stage.time} / {stage.label}
          </div>
        )}
        <Screen game={game} setGame={setGame} next={next} goTo={goTo} restart={restart} />
      </main>

      <Footer />
      <CMFloatAd />
    </div>
  );
}
