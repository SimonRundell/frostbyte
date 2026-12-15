import { useState } from 'react';
import { EXIT_TICKET } from '../data/gameData.js';
import Icon from '../components/Icon.jsx';
import Validation from '../components/Validation.jsx';

/**
 * Exit ticket with optional teacher guidance and marking (slides 22–23).
 * @param {Object} props
 * @param {Object} props.game - Game state.
 * @param {Function} props.setGame - Game state setter.
 * @param {Function} props.next - Go to the next stage.
 * @returns {JSX.Element}
 */
export default function ExitTicket({ game, setGame, next }) {
  const [teacher, setTeacher] = useState(false);
  const ex = game.exit;

  /**
   * @param {string} id - Question id.
   * @param {string} v - Answer text.
   */
  const setAnswer = (id, v) => setGame((g) => ({ ...g, exit: { ...g.exit, answers: { ...g.exit.answers, [id]: v } } }));

  /**
   * @param {string} id - Question id.
   * @param {number} v - Marks awarded.
   */
  const setMark = (id, v) => setGame((g) => ({ ...g, exit: { ...g.exit, marks: { ...g.exit.marks, [id]: v } } }));

  const totalMarks = EXIT_TICKET.reduce((s, q) => s + q.marks, 0);
  const awarded = EXIT_TICKET.reduce((s, q) => s + (ex.marks[q.id] || 0), 0);
  const missing = EXIT_TICKET.flatMap((q, i) => (ex.answers[q.id].trim() ? [] : [`an answer to question ${i + 1}`]));

  /** Show or hide the teacher guidance (confirm before showing). */
  const toggleTeacher = () => {
    if (!teacher && !window.confirm('Teacher only: reveal the answer guidance? Do this after answers are collected.')) return;
    setTeacher((t) => !t);
  };

  return (
    <div>
      <h1>Exit ticket</h1>
      <p className="lead">Independent assessment. Answer on your own.</p>

      {EXIT_TICKET.map((q, i) => (
        <section key={q.id} className="panel">
          <label className="field">
            <span className="field__label">
              {i + 1}. {q.question} <span className="marks">({q.marks} marks)</span>
            </span>
            <textarea
              className="field__input"
              rows={4}
              value={ex.answers[q.id]}
              onChange={(e) => setAnswer(q.id, e.target.value)}
            />
          </label>
          {teacher && (
            <div className="guidance">
              <p><span className="teacher-tag">Teacher</span> <strong>Guidance:</strong> {q.guidance}</p>
              <div className="score-buttons" role="group" aria-label={`Marks for question ${i + 1}`}>
                <span>Marks awarded:</span>
                {Array.from({ length: q.marks + 1 }, (_, n) => (
                  <button
                    key={n}
                    aria-pressed={ex.marks[q.id] === n}
                    aria-label={`${n} of ${q.marks} marks`}
                    className={'score-btn' + (ex.marks[q.id] === n ? ' score-btn--on' : '')}
                    onClick={() => setMark(q.id, n)}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      ))}

      {teacher && (
        <div className="notice">
          Exit ticket: {awarded} / {totalMarks} marks. This is not added to the team score.
        </div>
      )}

      <div className="btn-row">
        <button className="btn btn-row__spacer" onClick={toggleTeacher} aria-expanded={teacher}>
          {teacher ? 'Hide' : 'Show'} teacher answer guidance
        </button>
        <Validation missing={missing} />
        <button className="btn btn--primary" disabled={missing.length > 0} onClick={next}>
          Final results <Icon name="arrow" />
        </button>
      </div>
    </div>
  );
}
