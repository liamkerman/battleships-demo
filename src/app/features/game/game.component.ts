import { Component, inject } from '@angular/core';

import { BoardComponent } from '../board/board.component';
import { GameStatusComponent } from '../game-status/game-status.component';
import { Cell } from '../../models/game.models';
import { GameService } from '../../services/game.service';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [BoardComponent, GameStatusComponent],
  templateUrl: './game.component.html',
  styleUrl: './game.component.scss',
})
export class GameComponent {
  readonly gameService = inject(GameService);

  shoot(cell: Cell): void {
    this.gameService.shootAtComputer(cell.row, cell.col);
  }
}
