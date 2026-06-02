export interface Cell {
  row: number;
  col: number;
  hasShip: boolean;
  isRevealed: boolean;
  isHit: boolean;
}

export interface Board {
  cells: Cell[][];
}

export interface Player {
  name: string;
  board: Board;
  isComputer: boolean;
}

export type Turn = 'player' | 'computer';
export type Winner = 'player' | 'computer' | null;
export type ShotResult = 'hit' | 'miss' | null;

export interface GameState {
  player: Player;
  computer: Player;
  turn: Turn;
  lastMessage: string;
  lastShotResult: ShotResult;
  winner: Winner;
}
