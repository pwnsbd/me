import type { GamesSite } from './types';

/** The game-development site, linked from both themes' Home pages. */
export const GAMES_SITE: GamesSite = {
  url: 'https://chautari.dev/',
  label: 'chautari.dev',
  tagline: 'Small browser games, no install, your phone is the controller.',
  games: [
    {
      title: 'Roll',
      blurb: 'A tilt maze on a tiny planet. Roll the marble to the hole without losing the path.',
      url: 'https://chautari.dev/games/roll/',
    },
    {
      title: 'Sabda · शब्द',
      blurb: 'A daily Nepali word game. See an English word, find the pure Nepali word for it.',
      url: 'https://chautari.dev/games/sabda/',
    },
  ],
};
