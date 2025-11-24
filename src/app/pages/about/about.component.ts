import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-about',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatListModule,
  ],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  qualifications = [
    {
      name: 'Certyfikat ACE',
      desc: 'Certyfikowany Trener Personalny (od 2018 r.).',
      icon: 'military_tech',
    },
    {
      name: 'Korekcja Postawy',
      desc: 'Specjalista ds. funkcjonalnej korekcji i mobilności (FMS).',
      icon: 'accessibility',
    },
    {
      name: 'Dietetyka',
      desc: 'Kurs z zakresu podstaw żywienia i suplementacji w sporcie.',
      icon: 'local_dining',
    },
  ];

  processSteps = [
    {
      title: '1. Konsultacja i Ocena',
      desc: 'Precyzyjne określenie Twoich celów, formy i historii zdrowia.',
    },
    {
      title: '2. Indywidualny Plan',
      desc: 'Stworzenie spersonalizowanego planu treningowego i żywieniowego.',
    },
    {
      title: '3. Monitorowanie i Korekta',
      desc: 'Cotygodniowe wsparcie, korekty planu i motywacja do działania.',
    },
  ];

  @Output() scrollToSection = new EventEmitter<string>();

  scrollToSchedule() {
    this.scrollToSection.emit('book-training');
  }
}
