import { jsPDF } from 'jspdf';
import { SCORECARD, EXIT_TICKET, formatMoney } from './data/gameData.js';
import {
  catalogueItem,
  transformItem,
  incident,
  round1Spent,
  round3Spent,
  survivalPoints,
  scorecardTotal,
  autoScorecard,
  finalScore,
} from './state.js';

const MARGIN = 15;
const WIDTH = 180;

/**
 * Build and download the end-of-session summary report as a PDF, so results
 * can be sent to the teacher without anyone transcribing them by hand.
 * @param {Object} game - Game state.
 * @returns {void}
 */
export function downloadSummaryPdf(game) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  let y = MARGIN;

  /** @param {number} needed - Vertical space the next block needs. */
  const ensureSpace = (needed) => {
    if (y + needed > 285) {
      doc.addPage();
      y = MARGIN;
    }
  };

  /** @param {string} text - Heading text. */
  const heading = (text) => {
    ensureSpace(12);
    doc.setFont('helvetica', 'bold').setFontSize(14);
    doc.text(text, MARGIN, y);
    y += 7;
    doc.setFont('helvetica', 'normal').setFontSize(10);
  };

  /** @param {string} text - Body line, wrapped to the page width. */
  const line = (text) => {
    const wrapped = doc.splitTextToSize(text, WIDTH);
    ensureSpace(wrapped.length * 5 + 2);
    doc.text(wrapped, MARGIN, y);
    y += wrapped.length * 5 + 2;
  };

  doc.setFont('helvetica', 'bold').setFontSize(18);
  doc.text('FrostByte Adventures: Summary report', MARGIN, y);
  y += 8;
  doc.setFont('helvetica', 'normal').setFontSize(10);
  line(`Team: ${game.team.name || 'Unnamed team'}`);
  line(`Generated: ${new Date().toLocaleString('en-GB')}`);

  heading('Combined score');
  line(`Survival points: ${survivalPoints(game)}`);
  line(`Pitch score: ${scorecardTotal(game)} / 25`);
  line(`Combined score: ${finalScore(game)}`);

  heading('Round 1: Investments');
  line(`Spent ${formatMoney(round1Spent(game))}.`);
  for (const [id, p] of Object.entries(game.round1.purchases)) {
    line(`• ${catalogueItem(id).name} — ${p.func}: ${p.value}. Reduces the risk of ${p.risk}.`);
  }
  if (game.round1.notBought.id) {
    line(`Not bought: ${catalogueItem(game.round1.notBought.id).name} — ${game.round1.notBought.reason}`);
  }

  heading('Round 2: Survival report');
  for (const id of game.round2.incidentIds) {
    const inc = incident(id);
    const resp = game.round2.responses[id];
    if (!resp?.submitted) continue;
    line(
      `• ${inc.name}: ${resp.result.outcome} (−${resp.result.loss}${resp.bonus ? `, +5 bonus` : ''}). ${resp.explanation}`
    );
  }

  heading('Round 3: Transformation');
  line(`Spent ${formatMoney(round3Spent(game))}.`);
  for (const [id, p] of Object.entries(game.round3.purchases)) {
    line(`• ${transformItem(id).name}: ${p.benefit}`);
    line(`  KPI — ${p.kpi.name}: ${p.kpi.baseline} → ${p.kpi.target} (${p.kpi.method}).`);
  }

  heading('Pitch assessment');
  const breakdown = autoScorecard(game);
  for (const c of SCORECARD) {
    line(`• ${c.label}: ${breakdown[c.id].score} / 5 — ${breakdown[c.id].reason}`);
  }

  heading('Exit ticket');
  for (const [i, q] of EXIT_TICKET.entries()) {
    const mark = game.exit.marks[q.id];
    line(`${i + 1}. ${q.question} (${mark == null ? 'not marked' : `${mark} / ${q.marks}`})`);
    line(`   ${game.exit.answers[q.id] || '(no answer)'}`);
  }

  heading('Final reflection');
  line(`Most valuable investment: ${game.reflection.mostValuable || '(not answered)'}`);
  line(`What they would change: ${game.reflection.change || '(not answered)'}`);

  const filename = `frostbyte-${(game.team.name || 'team').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.pdf`;
  doc.save(filename);
}

