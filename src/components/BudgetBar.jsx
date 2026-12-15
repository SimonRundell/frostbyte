import { formatMoney } from '../data/gameData.js';

/**
 * Budget meter showing spend against a limit, as text and as a bar.
 * @param {Object} props
 * @param {number} props.spent - Pounds spent so far.
 * @param {number} props.budget - Budget limit in pounds.
 * @returns {JSX.Element}
 */
export default function BudgetBar({ spent, budget }) {
  const pct = Math.min(100, (spent / budget) * 100);
  return (
    <div className="budget">
      <div className="budget__text">
        <span>
          Spent <strong>{formatMoney(spent)}</strong> of {formatMoney(budget)}
        </span>
        <span className="budget__left">{formatMoney(budget - spent)} left</span>
      </div>
      <div
        className="budget__track"
        role="progressbar"
        aria-label="Budget spent"
        aria-valuemin={0}
        aria-valuemax={budget}
        aria-valuenow={spent}
        aria-valuetext={`${formatMoney(spent)} of ${formatMoney(budget)} spent`}
      >
        {/* Width is computed, so it is the one permitted inline style. */}
        <div className="budget__fill" style={{ width: pct + '%' }} />
      </div>
    </div>
  );
}
