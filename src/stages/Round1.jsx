import { CATALOGUE, ROUND1_BUDGET, BUSINESS_FUNCTIONS, formatMoney } from '../data/gameData.js';
import { round1Spent, catalogueItem } from '../state.js';
import BudgetBar from '../components/BudgetBar.jsx';
import ItemCard from '../components/ItemCard.jsx';
import Icon from '../components/Icon.jsx';
import LockActions from '../components/LockActions.jsx';

/**
 * Round 1: invest £25,000 and justify each purchase (slides 6–7).
 * @param {Object} props
 * @param {Object} props.game - Game state.
 * @param {Function} props.setGame - Game state setter.
 * @param {Function} props.next - Go to the next stage.
 * @returns {JSX.Element}
 */
export default function Round1({ game, setGame, next }) {
  const r1 = game.round1;
  const spent = round1Spent(game);
  const left = ROUND1_BUDGET - spent;
  const locked = r1.locked;

  /** @param {Object} patch - Fields to merge into Round 1 state. */
  const update = (patch) => setGame((g) => ({ ...g, round1: { ...g.round1, ...patch } }));

  /**
   * Buy or return an item.
   * @param {Object} item - Catalogue item.
   */
  const toggle = (item) => {
    if (locked) return;
    const purchases = { ...r1.purchases };
    if (purchases[item.id]) {
      delete purchases[item.id];
    } else {
      if (item.cost > left) return;
      purchases[item.id] = { func: item.functions[0], value: '', risk: '' };
    }
    const notBought = r1.notBought.id === item.id ? { id: '', reason: '' } : r1.notBought;
    update({ purchases, notBought });
  };

  /**
   * @param {string} id - Item id.
   * @param {Object} patch - Justification fields to merge.
   */
  const setPurchase = (id, patch) =>
    update({ purchases: { ...r1.purchases, [id]: { ...r1.purchases[id], ...patch } } });

  const ids = Object.keys(r1.purchases);
  const notBoughtOptions = CATALOGUE.filter((c) => !r1.purchases[c.id]);

  const missing = [];
  if (!ids.length) missing.push('buy at least one investment');
  ids.forEach((id) => {
    const p = r1.purchases[id];
    if (!p.value.trim() || !p.risk.trim()) missing.push(`value and risk for ${catalogueItem(id).name}`);
  });
  if (ids.length && (!r1.notBought.id || !r1.notBought.reason.trim())) missing.push('defend one item you did not buy');

  /** Confirm and lock the Round 1 investments. */
  const lockIn = () => {
    if (window.confirm(`Lock in ${ids.length} investments for ${formatMoney(spent)}? You cannot change them once the disasters begin.`)) {
      update({ locked: true });
      next();
    }
  };

  return (
    <div>
      <h1>Round 1: Invest £25,000</h1>
      <p className="lead">
        Choose investments for FrostByte. For every choice, decide which function benefits, what value is added and what
        risk is reduced. Be prepared to defend what you did <strong>not</strong> buy.
      </p>

      <BudgetBar spent={spent} budget={ROUND1_BUDGET} />

      {locked && (
        <div className="notice"><Icon name="lock" /> Your Round 1 investments are locked in.</div>
      )}

      <h2>Investment catalogue</h2>
      <div className="catalogue">
        {CATALOGUE.map((item) => (
          <ItemCard
            key={item.id}
            item={item}
            tag={item.functions.join(' · ')}
            owned={!!r1.purchases[item.id]}
            affordable={item.cost <= left}
            locked={locked}
            onToggle={() => toggle(item)}
          />
        ))}
      </div>

      {ids.length > 0 && (
        <section className="panel" aria-labelledby="r1-justify">
          <h2 id="r1-justify">Justify your purchases</h2>
          {ids.map((id) => {
            const item = catalogueItem(id);
            const p = r1.purchases[id];
            return (
              <div key={id} className="purchase">
                <div className="purchase__head">
                  <span>{item.name}</span>
                  <span className="muted">{formatMoney(item.cost)}</span>
                </div>
                <div className="form-grid">
                  <label className="field">
                    <span className="field__label">Function that benefits</span>
                    <select
                      className="field__input"
                      value={p.func}
                      disabled={locked}
                      onChange={(e) => setPurchase(id, { func: e.target.value })}
                    >
                      {BUSINESS_FUNCTIONS.map((f) => (
                        <option key={f}>{f}</option>
                      ))}
                    </select>
                  </label>
                  <label className="field">
                    <span className="field__label">Value added</span>
                    <input
                      className="field__input"
                      value={p.value}
                      disabled={locked}
                      onChange={(e) => setPurchase(id, { value: e.target.value })}
                      placeholder="e.g. faster check-in, more online sales"
                    />
                  </label>
                  <label className="field">
                    <span className="field__label">Risk reduced</span>
                    <input
                      className="field__input"
                      value={p.risk}
                      disabled={locked}
                      onChange={(e) => setPurchase(id, { risk: e.target.value })}
                      placeholder="e.g. lost bookings, downtime, data loss"
                    />
                  </label>
                </div>
              </div>
            );
          })}
        </section>
      )}

      {ids.length > 0 && (
        <section className="panel" aria-labelledby="r1-defend">
          <h2 id="r1-defend">Defend what you did NOT buy</h2>
          <div className="form-grid">
            <label className="field">
              <span className="field__label">Investment you rejected</span>
              <select
                className="field__input"
                value={r1.notBought.id}
                disabled={locked}
                onChange={(e) => update({ notBought: { ...r1.notBought, id: e.target.value } })}
              >
                <option value="">Choose…</option>
                {notBoughtOptions.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({formatMoney(c.cost)})
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span className="field__label">Why was it a lower priority?</span>
              <input
                className="field__input"
                value={r1.notBought.reason}
                disabled={locked}
                onChange={(e) => update({ notBought: { ...r1.notBought, reason: e.target.value } })}
                placeholder="We chose not to buy it because…"
              />
            </label>
          </div>
        </section>
      )}

      <LockActions
        locked={locked}
        missing={missing}
        lockLabel="Lock in investments"
        continueLabel="Continue to Round 2"
        onLock={lockIn}
        onContinue={next}
      />
    </div>
  );
}
