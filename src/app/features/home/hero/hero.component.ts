import { Component } from '@angular/core';
import { LucideGauge, LucideScanBarcode, LucideSparkles } from '@lucide/angular';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [LucideGauge, LucideScanBarcode, LucideSparkles],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent {}
