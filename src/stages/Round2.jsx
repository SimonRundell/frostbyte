import { useEffect } from 'react';
import { STARTING_POINTS, BONUS_POINTS, MIN_WORDS_FOR_STRONG, wordCount } from '../data/gameData.js';
import { catalogueItem, incident, scoreIncident, autoBonus, drawIncidents, survivalPoints } from '../state.js';
import Icon from '../components/Icon.jsx';

/** Display text and style modifier for each outcome. */
const OUTCOME = {
  full: { label: 'Fully mitigated', mod: 'good', icon: 'check' },
  partial: { label: 'Partial mitigation', mod: 'mid', icon: 'minus' },
  none: { label: 'No effective mitigation', mod: 'bad', icon: 'cross' },
};

const emptyResponse = { deployed: [], explanation: '', submitted: false, result: null, bonus: false };

/**
 * Round 2: survive three incident cards (slides 8–16).
 * Switches between card selection, incident play and the survival report.
 * @param {Object} props
 * @param {Object} props.game - Game state.
 * @param {Function} props.setGame - Game state setter.
 * @param {Function} props.next - Go to the next stage.
 * @returns {JSX.Element}
 */
export default function Round2({ game, setGame, next }) {
  const r2 = game.round2;

  /** @param {Object} patch - Fields to merge into Round 2 state. */
  const update = (patch) => setGame((g) => ({ ...g, round2: { ...g.round2, ...patch } }));

  if (!r2.started) return <Setup r2={r2} update={update} />;
  if (r2.index >= r2.incidentIds.length) return <Summary game={game} next={next} />;
  return <IncidentPlay game={game} update={update} />;
}

/**
 * Outcome badge with icon and text, so state never relies on colour alone.
 * @param {Object} props
 * @param {'full'|'partial'|'none'} props.outcome - Scored outcome.
 * @returns {JSX.Element}
 */
function OutcomeBadge({ outcome }) {
  const o = OUTCOME[outcome];
  return (
    <span className={`badge badge--${o.mod}`}>
      <Icon name={o.icon} /> {o.label}
    </span>
  );
}

/**
 * The scoring rules from slide 8.
 * @returns {JSX.Element}
 */
function Rules() {
  return (
    <section className="panel" aria-labelledby="r2-rules">
      <h2 id="r2-rules">Scoring</h2>
      <ul className="rules">
        <li className="rules__item"><span className="tag">{STARTING_POINTS}</span> Every team starts with {STARTING_POINTS} survival points.</li>
        <li className="rules__item"><span className="tag tag--good">0</span> Relevant investment + strong explanation: no loss.</li>
        <li className="rules__item"><span className="tag tag--mid">½</span> Partial mitigation: lose half the stated points.</li>
        <li className="rules__item"><span className="tag tag--bad">All</span> No effective mitigation: lose all stated points.</li>
        <li className="rules__item"><span className="tag tag--gold">+{BONUS_POINTS}</span> Exceptional business justification, awarded automatically for a fully mitigated incident with a detailed explanation.</li>
      </ul>
      <p className="muted">A strong explanation is at least {MIN_WORDS_FOR_STRONG} words and uses your existing investments.</p>
    </section>
  );
}

/**
 * The app draws three incident cards at random, hidden until revealed.
 * @param {Object} props
 * @param {Object} props.r2 - Round 2 state.
 * @param {Function} props.update - Round 2 state updater.
 * @returns {JSX.Element}
 */
function Setup({ r2, update }) {
  useEffect(() => {
    if (r2.incidentIds.length === 0) update({ incidentIds: drawIncidents() });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <h1>Round 2: Survive the disasters</h1>
      <p className="lead">Three incidents will hit FrostByte. Respond using the investments you have already made.</p>
      <Rules />

      <section className="panel" aria-labelledby="r2-select">
        <h2 id="r2-select">Your three incidents are drawn</h2>
        <p>
          The app has randomly drawn 3 of the 8 incident cards for your team. They stay hidden until you reveal each
          one in turn.
        </p>
      </section>

      <div className="btn-row">
        <button className="btn btn--primary" disabled={r2.incidentIds.length !== 3} onClick={() => update({ started: true, index: 0 })}>
          Reveal the first incident <Icon name="arrow" />
        </button>
      </div>
    </div>
  );
}

/**
 * One incident: choose investments, explain, then see the outcome.
 * @param {Object} props
 * @param {Object} props.game - Game state.
 * @param {Function} props.update - Round 2 state updater.
 * @returns {JSX.Element}
 */
function IncidentPlay({ game, update }) {
  const r2 = game.round2;
  const id = r2.incidentIds[r2.index];
  const inc = incident(id);
  const resp = r2.responses[id] || emptyResponse;
  const owned = Object.keys(game.round1.purchases);
  const words = wordCount(resp.explanation);
  const strong = words >= MIN_WORDS_FOR_STRONG;
  const relevant = new Set([...inc.full.flat(), ...inc.partial]);

  /** @param {Object} patch - Fields to merge into this incident's response. */
  const setResp = (patch) => update({ responses: { ...r2.responses, [id]: { ...resp, ...patch } } });

  /** @param {string} itemId - Investment to use or stop using. */
  const toggleDeploy = (itemId) => {
    if (resp.submitted) return;
    const deployed = resp.deployed.includes(itemId)
      ? resp.deployed.filter((x) => x !== itemId)
      : [...resp.deployed, itemId];
    setResp({ deployed });
  };

  /** Score and lock this response, awarding the bonus automatically. */
  const submit = () => {
    const result = scoreIncident(inc, resp.deployed, resp.explanation);
    setResp({ submitted: true, result, bonus: autoBonus(result, resp.explanation) });
  };

  const usedFullButWeak =
    resp.submitted &&
    resp.result.outcome === 'partial' &&
    !resp.result.strong &&
    inc.full.some((c) => c.every((x) => resp.deployed.includes(x)));

  return (
    <div>
      <div className="incident-progress">
        <span>Incident {r2.index + 1} of {r2.incidentIds.length}</span>
        <span>Survival points: <strong>{survivalPoints(game)}</strong></span>
      </div>

      <article className="incident" key={id} aria-labelledby="incident-title">
        <div className="incident__eyebrow"><Icon name="alert" /> Incident card {inc.number}</div>
        <h1 className="incident__title" id="incident-title">{inc.name}</h1>
        <p className="incident__desc">{inc.description}</p>
        <div className="incident__loss">Potential loss: {inc.loss} survival points</div>
        <p className="incident__question">{inc.question}</p>
      </article>

      <section className="panel" aria-labelledby="deploy-title">
        <h2 id="deploy-title">Which of your investments do you use?</h2>
        {owned.length === 0 ? (
          <p className="muted">You have no investments to use.</p>
        ) : (
          <div className="chip-row">
            {owned.map((itemId) => {
              const item = catalogueItem(itemId);
              const on = resp.deployed.includes(itemId);
              let cls = 'chip';
              let note = '';
              if (resp.submitted && on) {
                const hit = relevant.has(itemId);
                cls += hit ? ' chip--hit' : ' chip--miss';
                note = hit ? '(relevant)' : '(not relevant)';
              } else if (on) {
                cls += ' chip--on';
              }
              return (
                <button key={itemId} className={cls} onClick={() => toggleDeploy(itemId)} disabled={resp.submitted} aria-pressed={on}>
                  {on && <Icon name="check" />} {item.name} {note}
                </button>
              );
            })}
          </div>
        )}

        <label className="field">
          <span className="field__label">Explain your response using your existing investments</span>
          <textarea
            className="field__input"
            rows={4}
            value={resp.explanation}
            disabled={resp.submitted}
            onChange={(e) => setResp({ explanation: e.target.value })}
            placeholder="We would… This protects… because…"
            aria-describedby="word-count"
          />
        </label>
        <div id="word-count" className={'word-count' + (strong ? ' word-count--ok' : '')}>
          {strong && <Icon name="check" />}
          {words} words {strong ? '(strong length)' : `(aim for ${MIN_WORDS_FOR_STRONG} or more)`}
        </div>
      </section>

      {!resp.submitted ? (
        <div className="btn-row">
          {!resp.explanation.trim() && (
            <p className="validation btn-row__spacer" role="status">
              <Icon name="alert" /> Write an explanation to submit.
            </p>
          )}
          <button className="btn btn--primary" disabled={!resp.explanation.trim()} onClick={submit}>
            Submit response
          </button>
        </div>
      ) : (
        <section className={`panel result result--${OUTCOME[resp.result.outcome].mod}`} aria-live="polite">
          <div className="result__head">
            <OutcomeBadge outcome={resp.result.outcome} />
            <span className="result__loss">
              {resp.result.loss === 0 ? 'No points lost' : `−${resp.result.loss} survival points`}
            </span>
          </div>
          {usedFullButWeak && (
            <p>You used the right investment, but the explanation was not developed enough to avoid all losses.</p>
          )}
          <p><strong>Debrief:</strong> {inc.feedback}</p>
          <p className="muted">
            Most effective: {inc.full.map((combo) => combo.map((x) => catalogueItem(x).name).join(' + ')).join(' or ')}.
          </p>
          {resp.bonus && (
            <p className="badge badge--good">
              <Icon name="check" /> +{BONUS_POINTS} bonus awarded for exceptional business justification
            </p>
          )}
          <div className="btn-row">
            <button className="btn btn--primary" onClick={() => update({ index: r2.index + 1 })}>
              {r2.index + 1 < r2.incidentIds.length ? 'Next incident' : 'See your survival report'} <Icon name="arrow" />
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

/**
 * Survival report after all three incidents.
 * @param {Object} props
 * @param {Object} props.game - Game state.
 * @param {Function} props.next - Go to the next stage.
 * @returns {JSX.Element}
 */
function Summary({ game, next }) {
  const r2 = game.round2;

  return (
    <div>
      <h1>Survival report</h1>
      <div className="big-score">
        <div className="big-score__value">{survivalPoints(game)}</div>
        <div className="big-score__label">Survival points</div>
      </div>
      <section className="panel">
        <div className="table-wrap">
          <table className="table">
            <caption className="visually-hidden">Incident outcomes</caption>
            <thead>
              <tr>
                <th scope="col">Incident</th>
                <th scope="col">Outcome</th>
                <th scope="col">Loss</th>
                <th scope="col">Bonus</th>
              </tr>
            </thead>
            <tbody>
              {r2.incidentIds.map((id) => {
                const inc = incident(id);
                const resp = r2.responses[id];
                return (
                  <tr key={id}>
                    <td>{inc.name}</td>
                    <td><OutcomeBadge outcome={resp.result.outcome} /></td>
                    <td>−{resp.result.loss}</td>
                    <td>{resp.bonus ? `+${BONUS_POINTS}` : '—'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
      <div className="btn-row">
        <button className="btn btn--primary" onClick={next}>
          Round 3: Transform the business <Icon name="arrow" />
        </button>
      </div>
    </div>
  );
}
