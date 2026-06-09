import { Component, Input } from '@angular/core';
import { LucideBadgeCheck, LucideFactory, LucideHandshake, LucideMapPinned } from '@lucide/angular';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [LucideBadgeCheck, LucideFactory, LucideHandshake, LucideMapPinned],
  templateUrl: './stat-card.component.html',
  styleUrl: './stat-card.component.scss'
})
export class StatCardComponent {
  @Input({ required: true }) value = '';
  @Input({ required: true }) label = '';
  @Input() detail = '';
  @Input() icon: 'badge' | 'factory' | 'handshake' | 'map' = 'badge';
}
