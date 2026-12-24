import { describe, expect, it } from 'vitest';
import { MILESTONES, WELL_COLS, WELL_ROWS } from './milestones';
import { boardWithPiece, cellsFor, fullRowIndices, type Cell, type Piece } from './tetris/engine';

const fits = (board: Cell[][], piece: Piece) =>
  cellsFor(piece).every(
    ([x, y]) => x >= 0 && x < WELL_COLS && y < WELL_ROWS && (y < 0 || board[y][x] === null)
  );

const buriedHoles = (board: Cell[][]) => {
  let holes = 0;
  for (let x = 0; x < WELL_COLS; x++) {
    let covered = false;
    for (let y = 0; y < WELL_ROWS; y++) {
      if (board[y][x]) covered = true;
      else if (covered) holes++;
    }
  }
  return holes;
};

/** The board after each drop, oldest first. */
const boards = MILESTONES.reduce<Cell[][][]>(
  (acc, { piece }) => [...acc, boardWithPiece(acc[acc.length - 1], piece)],
  [Array.from({ length: WELL_ROWS }, () => Array<Cell>(WELL_COLS).fill(null))]
);

describe('milestone stack', () => {
  it('deals one full bag: each tetromino exactly once', () => {
    expect(MILESTONES.map((m) => m.piece.type).sort()).toEqual(['I', 'J', 'L', 'O', 'S', 'T', 'Z']);
  });

  it.each(MILESTONES.map((m, i) => [m.name, m.piece, i] as const))(
    '%s falls straight down and comes to rest',
    (_name, piece, i) => {
      for (let y = -4; y <= piece.y; y++) {
        expect(fits(boards[i], { ...piece, y })).toBe(true);
      }
      expect(fits(boards[i], { ...piece, y: piece.y + 1 })).toBe(false);
    }
  );

  it('never buries a hole', () => {
    expect(boards.map(buriedHoles)).toEqual(boards.map(() => 0));
  });

  it('clears nothing until Epic lands, which completes two lines', () => {
    expect(boards.map((b) => fullRowIndices(b).length)).toEqual([0, 0, 0, 0, 0, 0, 0, 2]);
    expect(MILESTONES[MILESTONES.length - 1].name).toBe('Epic');
  });
});
