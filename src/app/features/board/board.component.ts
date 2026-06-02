import { Component, input, output } from '@angular/core';

import { CellComponent } from '../cell/cell.component';
import { Board, Cell } from '../../models/game.models';

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [CellComponent],
  templateUrl: './board.component.html',
  styleUrl: './board.component.scss',
})
export class BoardComponent {
  readonly title = input.required<string>();
  readonly board = input.required<Board>();
  readonly revealShips = input(false);
  readonly isTarget = input(false);
  readonly disabled = input(false);
  readonly cellSelected = output<Cell>();

  isCellClickable(cell: Cell): boolean {
    return this.isTarget() && !this.disabled() && !cell.isRevealed;
  }

  selectCell(cell: Cell): void {
    if (this.isCellClickable(cell)) {
      this.cellSelected.emit(cell);
    }
  }
}
