import { Component, Input } from '@angular/core';
import { LucideCircleCheck } from '@lucide/angular';
import { Product } from '../../core/data/products.data';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [LucideCircleCheck],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss'
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
}
