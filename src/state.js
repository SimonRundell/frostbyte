import {
  CATALOGUE,
  INCIDENTS,
  TRANSFORMATION,
  ROUND1_BUDGET,
  ROUND3_BUDGET,
  STARTING_POINTS,
  BONUS_POINTS,
  MIN_WORDS_FOR_STRONG,
  EXCEPTIONAL_WORDS,
  SCORECARD,
  wordCount,
} from './data/gameData.js';

const SAVE_KEY = 'frostbyte-game-v1';
const BOARD_KEY = 'frostbyte-leaderboard-v1';

/**
 * Create a blank game state for a new team.
 * @returns {Object} Fresh game state.
 */
export function newGame() {
  return {
    stage: 0,
    maxStage: 0,
    starter: { business: '', consequences: ['', '', ''], func: '', serious: '' },
    team: { name: '', members: { it: '', security: '', finance: '', ops: '' } },
    round1: { purchases: {}, notBought: { id: '', reason: '' }, locked: false },
    round2: { incidentIds: [], index: 0, responses: {}, started: false },
    round3: { purchases: {}, locked: false },
    scorecard: Object.fromEntries(SCORECARD.map((s) => [s.id, null])),
    exit: { answers: { q1: '', q2: '', q3: '' }, marks: { q1: null, q2: null, q3: null } },
    reflection: { mostValuable: '', change: '' },
    savedToBoard: false,
  };
}

/**
 * Load the saved game from localStorage, or start a new one.
 * @returns {Object} Game state.
 */
export function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) return { ...newGame(), ...JSON.parse(raw) };
  } catch {
    /* ignore corrupt saves */
  }
  return newGame();
}

/**
 * Save the game to localStorage so a refresh does not lose progress.
 * @param {Object} game - Game state.
 * @returns {void}
 */
export function saveGame(game) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(game));
  } catch {
    /* storage may be unavailable */
  }
}

/**
 * Load the leaderboard for this computer.
 * @returns {Array<Object>} Leaderboard entries, highest score first.
 */
export function loadBoard() {
  try {
    return JSON.parse(localStorage.getItem(BOARD_KEY)) || [];
  } catch {
    return [];
  }
}

/**
 * Save the leaderboard for this computer.
 * @param {Array<Object>} board - Leaderboard entries.
 * @returns {void}
 */
export function saveBoard(board) {
  try {
    localStorage.setItem(BOARD_KEY, JSON.stringify(board));
  } catch {
    /* ignore */
  }
}

/**
 * Look up a Round 1 catalogue item.
 * @param {string} id - Item id.
 * @returns {Object|undefined}
 */
export const catalogueItem = (id) => CATALOGUE.find((c) => c.id === id);

/**
 * Look up a Round 3 transformation item.
 * @param {string} id - Item id.
 * @returns {Object|undefined}
 */
export const transformItem = (id) => TRANSFORMATION.find((c) => c.id === id);

/**
 * Look up an incident card.
 * @param {string} id - Incident id.
 * @returns {Object|undefined}
 */
export const incident = (id) => INCIDENTS.find((i) => i.id === id);

/**
 * Total spent in Round 1.
 * @param {Object} game - Game state.
 * @returns {number} Pounds spent.
 */
export const round1Spent = (game) =>
  Object.keys(game.round1.purchases).reduce((sum, id) => sum + catalogueItem(id).cost, 0);

/**
 * Total spent in Round 3.
 * @param {Object} game - Game state.
 * @returns {number} Pounds spent.
 */
export const round3Spent = (game) =>
  Object.keys(game.round3.purchases).reduce((sum, id) => sum + transformItem(id).cost, 0);

/**
 * Score one incident response.
 * - Full mitigation (deployed a complete "full" combination) AND a strong explanation: no loss.
 * - Full mitigation with a weak explanation, or any relevant partial mitigation: lose half (rounded up).
 * - Nothing relevant: lose everything.
 * @param {Object} inc - Incident card.
 * @param {string[]} deployed - Ids of the investments the team used.
 * @param {string} explanation - The team's written response.
 * @returns {{outcome: 'full'|'partial'|'none', loss: number, strong: boolean}}
 */
export function scoreIncident(inc, deployed, explanation) {
  const strong = wordCount(explanation) >= MIN_WORDS_FOR_STRONG;
  const fullHit = inc.full.some((combo) => combo.every((id) => deployed.includes(id)));
  const relevant = new Set([...inc.full.flat(), ...inc.partial]);
  const anyRelevant = deployed.some((id) => relevant.has(id));

  if (fullHit && strong) return { outcome: 'full', loss: 0, strong };
  if (fullHit || anyRelevant) return { outcome: 'partial', loss: Math.ceil(inc.loss / 2), strong };
  return { outcome: 'none', loss: inc.loss, strong };
}

/**
 * Whether a response earns the "exceptional business justification" bonus.
 * Awarded automatically for a fully mitigated incident explained in detail
 * (well beyond the minimum needed for "strong"), instead of a teacher decision.
 * @param {{outcome: string}} result - Scored result from scoreIncident.
 * @param {string} explanation - The team's written response.
 * @returns {boolean}
 */
export function autoBonus(result, explanation) {
  return result.outcome === 'full' && wordCount(explanation) >= EXCEPTIONAL_WORDS;
}

/**
 * Draw three different incident cards at random.
 * @returns {string[]} Three incident ids.
 */
export function drawIncidents() {
  const pool = [...INCIDENTS];
  const picks = [];
  while (picks.length < 3) picks.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0].id);
  return picks;
}

/**
 * Current survival points: 100, minus incident losses, plus teacher bonuses.
 * @param {Object} game - Game state.
 * @returns {number}
 */
export function survivalPoints(game) {
  let points = STARTING_POINTS;
  for (const id of game.round2.incidentIds) {
    const r = game.round2.responses[id];
    if (!r || !r.submitted) continue;
    points -= r.result.loss;
    if (r.bonus) points += BONUS_POINTS;
  }
  return points;
}

/**
 * Automatically mark the pitch against the five judging criteria (0–5 each),
 * from the team's own data, so the activity does not need a teacher to score
 * a live pitch. Each entry includes the reasoning shown to the team.
 * @param {Object} game - Game state.
 * @returns {Object<string, {score: number, reason: string}>}
 */
export function autoScorecard(game) {
  const r1 = Object.keys(game.round1.purchases);
  const r3 = Object.entries(game.round3.purchases);
  const functions = new Set(r1.flatMap((id) => catalogueItem(id).functions));
  const spend1 = round1Spent(game);
  const spend3 = round3Spent(game);

  const needs = Math.min(5, functions.size);

  const used1 = spend1 / ROUND1_BUDGET;
  const used3 = spend3 / ROUND3_BUDGET;
  const financial = Math.round(Math.min(used1, 1) * 3 + Math.min(used3, 1) * 2);

  const security = Math.round((survivalPoints(game) / (STARTING_POINTS + BONUS_POINTS * 3)) * 5);

  const value = Math.min(5, r3.length * 2) ;

  const texts = [
    ...Object.values(game.round2.responses).map((r) => r.explanation),
    ...r3.map(([, p]) => p.benefit),
  ];
  const avgWords = texts.length ? texts.reduce((s, t) => s + wordCount(t), 0) / texts.length : 0;
  const justification = Math.min(5, Math.round((avgWords / MIN_WORDS_FOR_STRONG) * 5) || 0);

  return {
    needs: { score: needs, reason: `Investments covered ${functions.size} different business function${functions.size === 1 ? '' : 's'}.` },
    financial: { score: Math.min(5, financial), reason: `Used ${Math.round(Math.min(used1, 1) * 100)}% of the Round 1 budget and ${Math.round(Math.min(used3, 1) * 100)}% of the investor fund.` },
    security: { score: Math.max(0, Math.min(5, security)), reason: `Finished with ${survivalPoints(game)} survival points out of a possible ${STARTING_POINTS + BONUS_POINTS * 3}.` },
    value: { score: value, reason: `Chose ${r3.length} transformation project${r3.length === 1 ? '' : 's'} with measurable KPIs.` },
    justification: { score: justification, reason: `Average explanation length was ${Math.round(avgWords)} words (aim for ${MIN_WORDS_FOR_STRONG}+).` },
  };
}

/**
 * Total of the judging scorecard (out of 25).
 * @param {Object} game - Game state.
 * @returns {number}
 */
export const scorecardTotal = (game) =>
  Object.values(game.scorecard).reduce((sum, v) => sum + (v || 0), 0);

/**
 * Combined score: survival points plus pitch score.
 * @param {Object} game - Game state.
 * @returns {number}
 */
export const finalScore = (game) => survivalPoints(game) + scorecardTotal(game);

/**
 * Whether the user has asked the OS to reduce motion.
 * @returns {boolean}
 */
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
