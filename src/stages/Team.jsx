import { ROLES } from '../data/gameData.js';
import Icon from '../components/Icon.jsx';
import Validation from '../components/Validation.jsx';

/**
 * Team setup: team name and consultancy roles (slide 5).
 * @param {Object} props
 * @param {Object} props.game - Game state.
 * @param {Function} props.setGame - Game state setter.
 * @param {Function} props.next - Go to the next stage.
 * @returns {JSX.Element}
 */
export default function Team({ game, setGame, next }) {
  const t = game.team;

  /** @param {string} name - Team name. */
  const setName = (name) => setGame((g) => ({ ...g, team: { ...g.team, name } }));

  /**
   * @param {string} id - Role id.
   * @param {string} v - Member name(s).
   */
  const setMember = (id, v) =>
    setGame((g) => ({ ...g, team: { ...g.team, members: { ...g.team.members, [id]: v } } }));

  const missing = [];
  if (!t.name.trim()) missing.push('a team name');
  ROLES.forEach((r) => !t.members[r.id].trim() && missing.push(r.title));

  return (
    <div>
      <h1>Assemble your consultancy</h1>
      <p className="lead">Give each role to a team member. Combine roles if your team is small.</p>

      <section className="panel">
        <label className="field">
          <span className="field__label">Team name</span>
          <input
            className="field__input field__input--large"
            value={t.name}
            maxLength={40}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ice Cold Consulting"
          />
        </label>
      </section>

      <div className="role-grid">
        {ROLES.map((r) => (
          <section key={r.id} className="panel role" aria-labelledby={`role-${r.id}`}>
            <div className="role__head">
              <span className="role__badge" aria-hidden="true">{r.badge}</span>
              <div>
                <h2 className="role__title" id={`role-${r.id}`}>{r.title}</h2>
                <span className="muted">{r.focus}</span>
              </div>
            </div>
            <label className="field">
              <span className="field__label">Name(s) of the {r.title.toLowerCase()}</span>
              <input
                className="field__input"
                value={t.members[r.id]}
                onChange={(e) => setMember(r.id, e.target.value)}
              />
            </label>
          </section>
        ))}
      </div>

      <div className="btn-row">
        <Validation missing={missing} />
        <button className="btn btn--primary" disabled={missing.length > 0} onClick={next}>
          Start Round 1 <Icon name="arrow" />
        </button>
      </div>
    </div>
  );
}
