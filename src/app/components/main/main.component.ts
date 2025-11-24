import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject } from '@angular/core';

import { HeaderComponent } from '../header/header.component';
import { HeroComponent } from '../../pages/hero/hero.component';
import { AchievementsComponent } from '../../pages/achievements/achievements.component';
import { TransformationsComponent } from '../../pages/transformations/transformations.component';
import { GalleryComponent } from '../../pages/gallery/gallery.component';
import { ScheduleComponent } from '../../pages/schedule/schedule.component';
import { AboutComponent } from '../../pages/about/about.component';
import { ContactsComponent } from '../../pages/contacts/contacts.component';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-main',
  imports: [
    CommonModule,
    HeaderComponent,
    HeroComponent,
    AchievementsComponent,
    TransformationsComponent,
    GalleryComponent,
    ScheduleComponent,
    AboutComponent,
    ContactsComponent,
  ],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss',
})
export class MainComponent implements AfterViewInit {
  private scrollService = inject(ScrollService);

  ngAfterViewInit(): void {
    this.setupIntersectionObserver();
  }

  private setupIntersectionObserver(): void {
    const sections = [
      'hero',
      'achievements',
      'transformations',
      'gallery',
      'about',
      'book-training',
      'contacts',
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.1) {
            this.scrollService.setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '0px 0px -50% 0px',
        threshold: 0.1,
      }
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });
  }

  onScroll(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }
}
