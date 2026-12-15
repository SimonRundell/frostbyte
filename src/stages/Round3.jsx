import { TRANSFORMATION, ROUND3_BUDGET, KPI_EXAMPLES, formatMoney } from '../data/gameData.js';
import { round3Spent, transformItem } from '../state.js';
import BudgetBar from '../components/BudgetBar.jsx';
import ItemCard from '../components/ItemCard.jsx';
import Icon from '../components/Icon.jsx';
import LockActions from '../components/LockActions.jsx';

/**
 * A blank plan for a newly selected transformation item.
 * @returns {Object}
 */
const emptyPlan = () => ({ benefit: '', risk: '', kpi: { name: '', baseline: '', target: '', method: '' } });

/** The KPI fields, in display order. */
const KPI_FIELDS = [
  { key: 'name', label: 'KPI' },
  { key: 'baseline', label: 'Now (baseline)' },
  { key: 'target', label: 'Target' },
  { key: 'method', label: 'Measurement method' },
];

/**
 * Round 3: spend the £10,000 investor fund and set KPIs (slides 17–19).
 * @param {Object} props
 * @param {Object} props.game - Game state.
 * @param {Function} props.setGame - Game state setter.
 * @param {Function} props.next - Go to the next stage.
 * @returns {JSX.Element}
 */
export default function Round3({ game, setGame, next }) {
  const r3 = game.round3;
  const spent = round3Spent(game);
  const left = ROUND3_BUDGET - spent;
  const locked = r3.locked;

  /** @param {Object} patch - Fields to merge into Round 3 state. */
  const update = (patch) => setGame((g) => ({ ...g, round3: { ...g.round3, ...patch } }));

  /** @param {Object} item - Transformation item to select or remove. */
  const toggle = (item) => {
    if (locked) return;
    const purchases = { ...r3.purchases };
    if (purchases[item.id]) delete purchases[item.id];
    else if (item.cost <= left) purchases[item.id] = emptyPlan();
    else return;
    update({ purchases });
  };

  /**
   * @param {string} id - Item id.
   * @param {Object} patch - Plan fields to merge.
   */
  const setPlan = (id, patch) => update({ purchases: { ...r3.purchases, [id]: { ...r3.purchases[id], ...patch } } });

  /**
   * @param {string} id - Item id.
   * @param {Object} patch - KPI fields to merge.
   */
  const setKpi = (id, patch) => setPlan(id, { kpi: { ...r3.purchases[id].kpi, ...patch } });

  const ids = Object.keys(r3.purchases);
  const missing = [];
  if (!ids.length) missing.push('select at least one technology');
  ids.forEach((id) => {
    const p = r3.purchases[id];
    const name = transformItem(id).name;
    if (!p.benefit.trim() || !p.risk.trim()) missing.push(`benefits and risks for ${name}`);
    if (KPI_FIELDS.some((f) => !p.kpi[f.key].trim())) missing.push(`a complete KPI for ${name}`);
  });

  /** Confirm and lock the transformation plan. */
  const lockIn = () => {
    if (window.confirm(`Lock in your transformation plan for ${formatMoney(spent)}?`)) {
      update({ locked: true });
      next();
    }
  };

  return (
    <div>
      <h1>Round 3: Transform the business</h1>
      <p className="lead">
        Investors have provided an additional <strong>£10,000</strong>. Choose new technologies to improve
        competitiveness, customer satisfaction and profitability.
      </p>

      <BudgetBar spent={spent} budget={ROUND3_BUDGET} />
      {locked && <div className="notice"><Icon name="lock" /> Your transformation plan is locked in.</div>}

      <h2>Transformation catalogue</h2>
      <div className="catalogue">
        {TRANSFORMATION.map((item) => (
          <ItemCard
            key={item.id}
            item={item}
            tag="Transformation"
            owned={!!r3.purchases[item.id]}
            affordable={item.cost <= left}
            locked={locked}
            onToggle={() => toggle(item)}
          />
        ))}
      </div>

      <section className="panel panel--alert" aria-labelledby="kpi-help">
        <h2 id="kpi-help">Prove your investment works</h2>
        <p>
          <strong>KPI</strong> = key performance indicator. For each investment choose a KPI, a target and a
          measurement method. Examples: {KPI_EXAMPLES.join(', ').toLowerCase()}.
        </p>
        <p className="muted">Example: reduce average check-in time from 8 to 4 minutes.</p>
      </section>

      {ids.map((id) => {
        const item = transformItem(id);
        const p = r3.purchases[id];
        return (
          <section key={id} className="panel" aria-labelledby={`plan-${id}`}>
            <div className="panel__title">
              <h2 id={`plan-${id}`}>{item.name}</h2>
              <span className="muted">{formatMoney(item.cost)}</span>
            </div>
            <div className="form-grid">
              <label className="field">
                <span className="field__label">Benefits</span>
                <textarea
                  className="field__input"
                  rows={2}
                  value={p.benefit}
                  disabled={locked}
                  onChange={(e) => setPlan(id, { benefit: e.target.value })}
                  placeholder="How will this improve competitiveness, satisfaction or profit?"
                />
              </label>
              <label className="field">
                <span className="field__label">Risks and implementation challenges</span>
                <textarea
                  className="field__input"
                  rows={2}
                  value={p.risk}
                  disabled={locked}
                  onChange={(e) => setPlan(id, { risk: e.target.value })}
                  placeholder="e.g. staff training, data protection, downtime during installation"
                />
              </label>
            </div>
            <h3 className="plan__kpi-title">Key performance indicator</h3>
            {!locked && (
              <div className="chip-row">
                <span className="muted">Suggestions (fills in the fields):</span>
                {item.kpis.map((k) => (
                  <button key={k.name} className="chip" onClick={() => setKpi(id, k)}>
                    {k.name}
                  </button>
                ))}
              </div>
            )}
            <div className="form-grid">
              {KPI_FIELDS.map((f) => (
                <label key={f.key} className="field">
                  <span className="field__label">{f.label}</span>
                  <input
                    className="field__input"
                    value={p.kpi[f.key]}
                    disabled={locked}
                    onChange={(e) => setKpi(id, { [f.key]: e.target.value })}
                  />
                </label>
              ))}
            </div>
          </section>
        );
      })}

      <LockActions
        locked={locked}
        missing={missing}
        lockLabel="Lock in transformation"
        continueLabel="Prepare your pitch"
        onLock={lockIn}
        onContinue={next}
      />
    </div>
  );
}
