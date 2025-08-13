import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { League } from '@shared/models';

@Component({
  selector: 'app-league-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './league-card.component.html',
})
export class LeagueCardComponent {
  league = input<League>();
}
