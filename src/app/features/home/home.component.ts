import { Component, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import {
  LucideCircleCheck,
  LucideDropletOff,
  LucideGauge,
  LucideMail,
  LucideMapPin,
  LucideMessageCircle,
  LucidePhoneCall,
  LucidePlugZap,
  LucideScanBarcode,
  LucideShieldCheck,
  LucideWifi
} from '@lucide/angular';
import { CONTACT_INFO } from '../../core/data/contact.data';
import { PRODUCTS } from '../../core/data/products.data';
import { SERVICES } from '../../core/data/services.data';
import { PRODUCT_VIDEOS } from '../../core/data/videos.data';
import { ContactFormComponent } from '../../shared/contact-form/contact-form.component';
import { ProductCardComponent } from '../../shared/product-card/product-card.component';
import { SectionTitleComponent } from '../../shared/section-title/section-title.component';
import { ServiceCardComponent } from '../../shared/service-card/service-card.component';
import { StatCardComponent } from '../../shared/stat-card/stat-card.component';
import { VideoCardComponent } from '../../shared/video-card/video-card.component';
import { HeroComponent } from './hero/hero.component';
import { CodingDemoComponent } from './coding-demo/coding-demo.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    CodingDemoComponent,
    SectionTitleComponent,
    StatCardComponent,
    ProductCardComponent,
    ServiceCardComponent,
    ContactFormComponent,
    VideoCardComponent,
    LucideCircleCheck,
    LucideDropletOff,
    LucideGauge,
    LucideMail,
    LucideMapPin,
    LucideMessageCircle,
    LucidePhoneCall,
    LucidePlugZap,
    LucideScanBarcode,
    LucideShieldCheck,
    LucideWifi
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  protected readonly products = PRODUCTS;
  protected readonly services = SERVICES;
  protected readonly contact = CONTACT_INFO;
  protected readonly videos = PRODUCT_VIDEOS;

  protected readonly industries = [
    'Alimentos',
    'Bebidas',
    'Farmaceutica',
    'Quimica',
    'Bienes de consumo',
    'Materiales plasticos',
    'Embalaje primario',
    'Embalaje secundario'
  ];

  protected readonly advantages = [
    { label: 'Sin aditivos', icon: 'droplet' },
    { label: 'Bajo mantenimiento', icon: 'gauge' },
    { label: 'Alta resolucion', icon: 'scan' },
    { label: 'Conectividad WiFi, Ethernet y USB', icon: 'wifi' },
    { label: 'Integracion simple', icon: 'plug' },
    { label: 'No requiere permisos de SEDRONAR', icon: 'shield' }
  ];

  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  constructor() {
    this.title.setTitle('Industrial Coding | Codificadores industriales Zenjet en Argentina');
    this.meta.updateTag({
      name: 'description',
      content:
        'Venta, alquiler, mantenimiento, repuestos e importacion de codificadores industriales Zenjet y multimarca en Pilar, Buenos Aires.'
    });
  }
}
