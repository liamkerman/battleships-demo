import { Component, input } from '@angular/core';

import { GameState } from '../../models/game.models';

@Component({
  selector: 'app-game-status',
  standalone: true,
  templateUrl: './game-status.component.html',
  styleUrl: './game-status.component.scss',
})
export class GameStatusComponent {
  readonly state = input.required<GameState>();
  readonly playerShipsLeft = input.required<number>();
  readonly computerShipsLeft = input.required<number>();
}
