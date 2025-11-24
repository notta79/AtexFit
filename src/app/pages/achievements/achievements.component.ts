import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';

interface Metric {
  value: string;
  label: string;
  icon: string;
  color: 'primary' | 'accent';
}

@Component({
  selector: 'app-achievements',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatGridListModule,
    MatIconModule,
    MatDividerModule,
    MatListModule,
  ],
  templateUrl: './achievements.component.html',
  styleUrl: './achievements.component.scss',
})
export class AchievementsComponent {
  metrics: Metric[] = [
    {
      value: '12 000+',
      label: 'Przeprowadzonych Godzin Treningów',
      icon: 'timer',
      color: 'primary',
    },
    {
      value: '98%',
      label: 'Poziom Satysfakcji Klientów',
      icon: 'thumb_up',
      color: 'accent',
    },
    {
      value: '500+',
      label: 'Zadowolonych Klientów',
      icon: 'people',
      color: 'primary',
    },
    {
      value: '-1.5 TONY',
      label: 'Łączna Strata Wagi przez Klientów',
      icon: 'scale',
      color: 'accent',
    },
  ];

  mediaLogos = [
    { name: 'Fitness Magazyn', logo: 'logos/media_1.svg' },
    { name: 'Biznes Zdrowie', logo: 'logos/media_2.svg' },
    { name: 'Najlepszy Trener', logo: 'logos/media_3.svg' },
  ];

  specialProjects = [
    'Kompleksowa rehabilitacja po urazach kręgosłupa (4 przypadki).',
    'Wdrożenie programu Corporate Wellness dla firm z sektora IT.',
    'Przygotowanie zawodników do maratonów i półmaratonów (12 osób).',
  ];

  @Output() scrollToSection = new EventEmitter<string>();

  scrollToSchedule() {
    this.scrollToSection.emit('book-training');
  }
}
