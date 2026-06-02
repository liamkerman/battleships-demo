import { Component, computed, input, output } from '@angular/core';

import { Cell } from '../../models/game.models';

@Component({
  selector: 'app-cell',
  standalone: true,
  templateUrl: './cell.component.html',
  styleUrl: './cell.component.scss',
})
export class CellComponent {
  readonly cell = input.required<Cell>();
  readonly revealShips = input(false);
  readonly clickable = input(false);
  readonly cellSelected = output<Cell>();

  readonly isClickable = computed(() => this.clickable() && !this.cell().isRevealed);
  readonly label = computed(() => {
    const cell = this.cell();
    const position = `${String.fromCharCode(65 + cell.row)}${cell.col + 1}`;

    if (!cell.isRevealed) {
      return `Pole ${position}`;
    }

    return cell.isHit ? `Zásah na poli ${position}` : `Voda na poli ${position}`;
  });

  selectCell(): void {
    if (this.isClickable()) {
      this.cellSelected.emit(this.cell());
    }
  }
}
