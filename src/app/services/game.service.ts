import { Injectable, computed, inject, signal } from '@angular/core';

import { Board, GameState, Player, ShotResult } from '../models/game.models';
import { BoardService } from './board.service';
import { ComputerPlayerService } from './computer-player.service';

@Injectable({
  providedIn: 'root',
})
export class GameService {
  private readonly boardService = inject(BoardService);
  private readonly computerPlayerService = inject(ComputerPlayerService);
  private readonly gameState = signal<GameState>(this.createInitialState());

  readonly state = this.gameState.asReadonly();
  readonly playerShipsLeft = computed(() => this.countShipsLeft(this.state().player.board));
  readonly computerShipsLeft = computed(() => this.countShipsLeft(this.state().computer.board));

  newGame(): void {
    this.gameState.set(this.createInitialState());
  }

  shootAtComputer(row: number, col: number): void {
    const state = this.state();
    const target = state.computer.board.cells[row][col];

    if (state.winner || state.turn !== 'player' || target.isRevealed) {
      return;
    }

    const computerBoard = this.boardService.revealCell(state.computer.board, row, col);
    const playerResult: ShotResult = target.hasShip ? 'hit' : 'miss';
    const playerWon = this.boardService.areAllShipsSunk(computerBoard);

    if (playerWon) {
      this.gameState.set({
        ...state,
        computer: {
          ...state.computer,
          board: computerBoard,
        },
        lastShotResult: playerResult,
        lastMessage: target.hasShip
          ? 'Trafili ste poslednú loď počítača.'
          : 'Voda. Počítač už nemá žiadne lode.',
        turn: 'player',
        winner: 'player',
      });
      return;
    }

    const stateAfterPlayerShot: GameState = {
      ...state,
      computer: {
        ...state.computer,
        board: computerBoard,
      },
      lastShotResult: playerResult,
      lastMessage: target.hasShip ? 'Zásah! Počítač odpovedá.' : 'Voda. Počítač odpovedá.',
      turn: 'computer',
    };

    this.gameState.set(stateAfterPlayerShot);
    this.playComputerTurn();
  }

  private playComputerTurn(): void {
    const state = this.state();
    const target = this.computerPlayerService.pickTarget(state.player.board);

    if (!target) {
      this.gameState.update((currentState) => ({
        ...currentState,
        lastMessage: 'Počítač už nemá kam strieľať.',
        turn: 'player',
      }));
      return;
    }

    const playerBoard = this.boardService.revealCell(state.player.board, target.row, target.col);
    const computerResult: ShotResult = target.hasShip ? 'hit' : 'miss';
    const computerWon = this.boardService.areAllShipsSunk(playerBoard);

    this.gameState.set({
      ...state,
      player: {
        ...state.player,
        board: playerBoard,
      },
      lastShotResult: computerResult,
      lastMessage: target.hasShip
        ? `Počítač trafil vaše pole ${this.formatPosition(target.row, target.col)}.`
        : `Počítač minul na poli ${this.formatPosition(target.row, target.col)}.`,
      turn: computerWon ? 'computer' : 'player',
      winner: computerWon ? 'computer' : null,
    });
  }

  private createInitialState(): GameState {
    return {
      player: this.createPlayer('Hráč', false),
      computer: this.createPlayer('Počítač', true),
      turn: 'player',
      lastMessage: 'Vyberte políčko na ploche počítača.',
      lastShotResult: null,
      winner: null,
    };
  }

  private createPlayer(name: string, isComputer: boolean): Player {
    return {
      name,
      isComputer,
      board: this.boardService.createBoard(),
    };
  }

  private countShipsLeft(board: Board): number {
    return board.cells.flat().filter((cell) => cell.hasShip && !cell.isHit).length;
  }

  private formatPosition(row: number, col: number): string {
    return `${String.fromCharCode(65 + row)}${col + 1}`;
  }
}
