import { Component, Input } from '@angular/core';
import { ProductVideo } from '../../core/data/videos.data';

@Component({
  selector: 'app-video-card',
  standalone: true,
  templateUrl: './video-card.component.html',
  styleUrl: './video-card.component.scss'
})
export class VideoCardComponent {
  @Input({ required: true }) video!: ProductVideo;
}
