import { Component, HostListener, inject, signal } from '@angular/core';
import { LucideMenu, LucideMessageCircle, LucideMoon, LucideSun, LucideX } from '@lucide/angular';
import { ThemeService } from '../../core/services/theme.service';
import { BrandMarkComponent } from '../../shared/brand-mark/brand-mark.component';

interface NavigationItem {
  label: string;
  href: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    BrandMarkComponent,
    LucideMenu,
    LucideMessageCircle,
    LucideMoon,
    LucideSun,
    LucideX
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  protected readonly themeService = inject(ThemeService);
  protected readonly menuOpen = signal(false);

  protected readonly navigationItems: NavigationItem[] = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Equipos', href: '#equipos' },
    { label: 'Videos', href: '#videos' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Tecnologia', href: '#tecnologia' },
    { label: 'Contacto', href: '#contacto' }
  ];

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  protected closeMenuWithEscape(): void {
    this.closeMenu();
  }
}
