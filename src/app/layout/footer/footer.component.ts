import { Component } from '@angular/core';
import { CONTACT_INFO } from '../../core/data/contact.data';
import { BrandMarkComponent } from '../../shared/brand-mark/brand-mark.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [BrandMarkComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  protected readonly contact = CONTACT_INFO;
}
