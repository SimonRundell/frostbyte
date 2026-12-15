import Icon from '../components/Icon.jsx';

/**
 * Opening briefing: session facts and the mission (slides 1–2).
 * @param {Object} props
 * @param {Object} props.game - Game state.
 * @param {Function} props.next - Go to the next stage.
 * @param {Function} props.goTo - Go to a stage by index.
 * @returns {JSX.Element}
 */
export default function Title({ game, next, goTo }) {
  const resuming = game.maxStage > 0;
  return (
    <div className="briefing">
      <div className="briefing__intro">
        <div className="eyebrow">Content area 5 / Business context</div>
        <h1 className="briefing__headline">The Business Survival Challenge</h1>
        <hr className="briefing__rule" />
        <p className="lead">Your mission: keep a business operational, secure and profitable.</p>
        <ul className="fact-list">
          <li className="fact-list__item"><Icon name="clock" /> Session time: 1 hour 15 minutes</li>
          <li className="fact-list__item"><Icon name="users" /> Team competition</li>
          <li className="fact-list__item"><Icon name="pound" /> £25,000 starting budget</li>
        </ul>
        <div className="btn-row btn-row--start">
          {resuming ? (
            <>
              <button className="btn btn--primary btn--large" onClick={() => goTo(game.maxStage)}>
                Continue where you left off <Icon name="arrow" />
              </button>
              <button className="btn" onClick={next}>Go to the starter</button>
            </>
          ) : (
            <button className="btn btn--primary btn--large" onClick={next}>
              Begin the challenge <Icon name="arrow" />
            </button>
          )}
        </div>
      </div>

      <section className="panel panel--alert briefing__mission" aria-labelledby="mission-title">
        <h2 id="mission-title">Your mission today</h2>
        <ol className="numbered">
          <li>Explain how technology adds business value.</li>
          <li>Connect digital systems to business functions.</li>
          <li>Assess financial, operational and reputational risks.</li>
          <li>Justify investments and measure their success.</li>
        </ol>
      </section>
    </div>
  );
}
