import { Injectable } from '@angular/core';

import { Board, Cell } from '../models/game.models';
import { BoardService } from './board.service';

@Injectable({
  providedIn: 'root',
})
export class ComputerPlayerService {
  constructor(private readonly boardService: BoardService) {}

  pickTarget(board: Board): Cell | null {
    const unrevealedCells = this.boardService.getUnrevealedCells(board);

    if (unrevealedCells.length === 0) {
      return null;
    }

    return unrevealedCells[Math.floor(Math.random() * unrevealedCells.length)];
  }
}
