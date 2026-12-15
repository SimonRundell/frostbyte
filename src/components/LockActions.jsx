import Icon from './Icon.jsx';
import Validation from './Validation.jsx';

/**
 * Action row for an investment round: "Lock in" (with inline validation)
 * before choices are locked, then "Continue" afterwards.
 * @param {Object} props
 * @param {boolean} props.locked - Whether choices are locked in.
 * @param {string[]} props.missing - What is still needed before locking.
 * @param {string} props.lockLabel - Text for the lock button.
 * @param {string} props.continueLabel - Text for the continue button.
 * @param {Function} props.onLock - Called to lock in choices.
 * @param {Function} props.onContinue - Called to move on once locked.
 * @returns {JSX.Element}
 */
export default function LockActions({ locked, missing, lockLabel, continueLabel, onLock, onContinue }) {
  return (
    <div className="btn-row">
      {locked ? (
        <button className="btn btn--primary" onClick={onContinue}>
          {continueLabel} <Icon name="arrow" />
        </button>
      ) : (
        <>
          <Validation missing={missing} />
          <button className="btn btn--primary" disabled={missing.length > 0} onClick={onLock}>
            <Icon name="lock" /> {lockLabel}
          </button>
        </>
      )}
    </div>
  );
}
