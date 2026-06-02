import { Injectable } from '@angular/core';

import { Board, Cell } from '../models/game.models';

const BOARD_SIZE = 10;
const FLEET = [6, 5, 5, 3, 3];

@Injectable({
  providedIn: 'root',
})
export class BoardService {
  createBoard(): Board {
    const board: Board = {
      cells: Array.from({ length: BOARD_SIZE }, (_, row) =>
        Array.from({ length: BOARD_SIZE }, (_, col) => ({
          row,
          col,
          hasShip: false,
          isRevealed: false,
          isHit: false,
        })),
      ),
    };

    this.placeFleet(board);
    return board;
  }

  revealCell(board: Board, row: number, col: number): Board {
    return {
      cells: board.cells.map((cellRow, rowIndex) =>
        cellRow.map((cell) => {
          if (rowIndex !== row || cell.col !== col) {
            return cell;
          }

          return {
            ...cell,
            isRevealed: true,
            isHit: cell.hasShip,
          };
        }),
      ),
    };
  }

  areAllShipsSunk(board: Board): boolean {
    return board.cells.flat().every((cell) => !cell.hasShip || cell.isHit);
  }

  getUnrevealedCells(board: Board): Cell[] {
    return board.cells.flat().filter((cell) => !cell.isRevealed);
  }

  private placeFleet(board: Board): void {
    for (const shipSize of FLEET) {
      this.placeShip(board, shipSize);
    }
  }

  private placeShip(board: Board, shipSize: number): void {
    let placed = false;

    while (!placed) {
      const horizontal = Math.random() >= 0.5;
      const row = this.randomInt(BOARD_SIZE);
      const col = this.randomInt(BOARD_SIZE);

      if (this.canPlaceShip(board, row, col, shipSize, horizontal)) {
        for (let offset = 0; offset < shipSize; offset++) {
          const targetRow = horizontal ? row : row + offset;
          const targetCol = horizontal ? col + offset : col;
          board.cells[targetRow][targetCol].hasShip = true;
        }

        placed = true;
      }
    }
  }

  private canPlaceShip(
    board: Board,
    row: number,
    col: number,
    shipSize: number,
    horizontal: boolean,
  ): boolean {
    const endRow = horizontal ? row : row + shipSize - 1;
    const endCol = horizontal ? col + shipSize - 1 : col;

    if (endRow >= BOARD_SIZE || endCol >= BOARD_SIZE) {
      return false;
    }

    for (let offset = 0; offset < shipSize; offset++) {
      const targetRow = horizontal ? row : row + offset;
      const targetCol = horizontal ? col + offset : col;

      if (!this.isCellAndNeighboursClear(board, targetRow, targetCol)) {
        return false;
      }
    }

    return true;
  }

  private isCellAndNeighboursClear(board: Board, row: number, col: number): boolean {
    for (let rowOffset = -1; rowOffset <= 1; rowOffset++) {
      for (let colOffset = -1; colOffset <= 1; colOffset++) {
        const targetRow = row + rowOffset;
        const targetCol = col + colOffset;

        if (!this.isInsideBoard(targetRow, targetCol)) {
          continue;
        }

        if (board.cells[targetRow][targetCol].hasShip) {
          return false;
        }
      }
    }

    return true;
  }

  private isInsideBoard(row: number, col: number): boolean {
    return row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
  }

  private randomInt(max: number): number {
    return Math.floor(Math.random() * max);
  }
}
