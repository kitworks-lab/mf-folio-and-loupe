export const CANVAS_WIDTH = 600;
export const CANVAS_HEIGHT = 520;

export const MIN_DIFF_SEPARATION = 78;
export const HIT_PADDING_PX = 8;

export const INITIAL_HINTS = 3;
export const MISTAKE_TIME_PENALTY = 5;
export const WARNING_TIME_THRESHOLD = 40;
export const URGENT_TIME_THRESHOLD = 22;

export const LOUPE_ZOOM = 2.2;
export const LOUPE_RADIUS = 72;

export const RETICLE_SPEED_PX_PER_SEC = 290;

export const SCORING = Object.freeze({
  baseFindPoints: 150,
  streakStepBonus: 50,
  maxStreakMultiplier: 6,
  timeBonusPerSecond: 15,
  perfectAccuracyBonus: 350,
  mistakePenaltyPoints: 40,
});

export const DIFFICULTY_TIERS = Object.freeze({
  Apprentice: { label: 'Apprentice', activeCount: 8, timeLimit: 120 },
  Inspector: { label: 'Inspector', activeCount: 9, timeLimit: 125 },
  Curator: { label: 'Curator', activeCount: 10, timeLimit: 130 },
  Archivist: { label: 'Archivist', activeCount: 11, timeLimit: 140 },
  Grandmaster: { label: 'Grandmaster', activeCount: 12, timeLimit: 150 },
});
