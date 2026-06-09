import { Component, Input } from '@angular/core';
import {
  LucideHandshake,
  LucideImport,
  LucidePackageCheck,
  LucidePrinter,
  LucideSettings,
  LucideWrench
} from '@lucide/angular';
import { Service } from '../../core/data/services.data';

@Component({
  selector: 'app-service-card',
  standalone: true,
  imports: [
    LucideHandshake,
    LucideImport,
    LucidePackageCheck,
    LucidePrinter,
    LucideSettings,
    LucideWrench
  ],
  templateUrl: './service-card.component.html',
  styleUrl: './service-card.component.scss'
})
export class ServiceCardComponent {
  @Input({ required: true }) service!: Service;
}
