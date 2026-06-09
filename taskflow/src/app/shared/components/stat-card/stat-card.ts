import { Component, input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  templateUrl: './stat-card.html',
  styleUrl: './stat-card.scss'
})
export class StatCard {
  label = input.required<string>();
  value = input.required<number>();
  icon  = input.required<string>();
  bg    = input<string>('#ede9fe');
  iconColor = input<string>('#6366f1');
}
