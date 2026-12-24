/**
 * The Home stack: one milestone per tetromino, oldest first, which is also the
 * order the pieces drop. Seven milestones make one full Tetris "bag" (each of
 * the seven pieces exactly once).
 *
 * The positions are real drops, not decoration: every piece falls straight
 * down its column and rests on the floor or the stack, nothing leaves a buried
 * hole, and no row fills early. The last piece fits the only gap and would
 * clear two lines. milestones.test.ts replays the stack to hold all of that,
 * so moving one piece means re-solving the ones dropped after it.
 */
import type { Piece } from './tetris/engine';

export const WELL_COLS = 10;
export const WELL_ROWS = 13;

export interface Milestone {
  piece: Piece;
  name: string;
  org?: string;
  detail: string;
  when: string;
  href?: string;
}

export const MILESTONES: readonly Milestone[] = [
  {
    piece: { type: 'O', rotation: 0, x: 0, y: 11 },
    name: 'Nobel Explorers',
    detail: 'Taught 60+ students across Ukraine, Taiwan, and Brazil',
    when: '2022',
    href: '/projects/nobel-explorers/',
  },
  {
    piece: { type: 'L', rotation: 0, x: 6, y: 11 },
    name: 'Terp Rater',
    detail: 'Chrome extension with 51 users and a 5.0★ rating',
    when: '2024',
    href: '/projects/terp-rater/',
  },
  {
    piece: { type: 'J', rotation: 1, x: -1, y: 10 },
    name: 'Movement Map',
    org: 'Capital Technology Group',
    detail: 'Cut 270M rows of data to 3.2M and load times by 80%',
    when: 'Summer 2025',
    href: '/projects/movement-map/',
  },
  {
    piece: { type: 'S', rotation: 0, x: 4, y: 11 },
    name: 'Echtralex',
    detail: 'Took a client’s transcript work from 12 minutes to 8.5',
    when: 'Spring 2026',
    href: '/projects/echtralex-lexicography/',
  },
  {
    piece: { type: 'T', rotation: 2, x: 6, y: 9 },
    name: 'DoodleSum',
    org: 'Capital Technology Group',
    detail: 'Turns K-8 math teachers’ slides into animated clips',
    when: 'Summer 2026',
    href: '/projects/doodlesum/',
  },
  {
    piece: { type: 'I', rotation: 1, x: 7, y: 9 },
    name: 'University of Maryland',
    detail: 'B.S. Computer Science in three and a half years, two minors, 3.90 GPA',
    when: 'Dec 2026',
  },
  {
    piece: { type: 'Z', rotation: 1, x: 2, y: 10 },
    name: 'Epic',
    detail: 'Building healthcare software',
    when: 'Now',
  },
];
