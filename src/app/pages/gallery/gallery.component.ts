import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIcon, MatIconModule } from '@angular/material/icon';

interface GalleryItem {
  id: number;
  url: string;
  category: 'personalne' | 'grupowe' | 'outdoor' | 'sprzęt';
  description: string;
}

@Component({
  selector: 'app-gallery',
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatGridListModule,
    MatIconModule,
    MatDividerModule,
    MatButtonToggleModule,
    MatIcon,
  ],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
})
export class GalleryComponent {
  galleryItems: GalleryItem[] = [
    {
      id: 1,
      url: 'gallery/p_1.jpg',
      category: 'personalne',
      description: 'Trening siłowy z klientem',
    },
    {
      id: 2,
      url: 'gallery/g_1.jpg',
      category: 'grupowe',
      description: 'Energia na zajęciach grupowych',
    },
    {
      id: 3,
      url: 'gallery/o_1.jpg',
      category: 'outdoor',
      description: 'Bieganie funkcjonalne w parku',
    },
    {
      id: 4,
      url: 'gallery/s_1.jpg',
      category: 'sprzęt',
      description: 'Nowoczesne wyposażenie siłowni',
    },
    {
      id: 5,
      url: 'gallery/p_2.jpg',
      category: 'personalne',
      description: 'Ćwiczenia z gumami oporowymi',
    },
    {
      id: 6,
      url: 'gallery/g_2.jpg',
      category: 'grupowe',
      description: 'Wspólna rozgrzewka',
    },
    {
      id: 7,
      url: 'gallery/o_2.jpg',
      category: 'outdoor',
      description: 'Sesja jogi na świeżym powietrzu',
    },
    {
      id: 8,
      url: 'gallery/p_3.jpg',
      category: 'personalne',
      description: 'Korekta techniki przysiadu',
    },
  ];

  selectedCategory: 'all' | 'personalne' | 'grupowe' | 'outdoor' | 'sprzęt' =
    'all';

  get filteredItems(): GalleryItem[] {
    if (this.selectedCategory === 'all') {
      return this.galleryItems;
    }
    return this.galleryItems.filter(
      (item) => item.category === this.selectedCategory
    );
  }

  get cols(): number {
    if (window.innerWidth <= 420) return 1;
    if (window.innerWidth <= 1000) return 2;
    return 4;
  }

  trackByFn(index: number, item: GalleryItem): number {
    return item.id;
  }

  @Output() scrollToSection = new EventEmitter<string>();

  scrollToSchedule() {
    this.scrollToSection.emit('book-training');
  }
}
