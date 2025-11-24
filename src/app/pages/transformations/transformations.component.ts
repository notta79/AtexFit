import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';

interface Transformation {
  id: number;
  clientName: string;
  beforeImg: string;
  afterImg: string;
  duration: string;
  result: string;
  story: string;
  rating: number;
}

@Component({
  selector: 'app-transformations',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatGridListModule,
    MatIconModule,
    MatDividerModule,
  ],
  templateUrl: './transformations.component.html',
  styleUrl: './transformations.component.scss',
})
export class TransformationsComponent {
  transformations: Transformation[] = [
    {
      id: 1,
      clientName: 'Anna K.',
      beforeImg: 'transformations/anna_before.png',
      afterImg: 'transformations/anna_after.png',
      duration: '12 tygodni',
      result: '-12 kg, +30% siły',
      story:
        'Przyszłam bez wiary w sukces, ale dzięki planowi Ivana odzyskałam energię i pewność siebie. Najlepsza decyzja!',
      rating: 5,
    },
    {
      id: 2,
      clientName: 'Marek Z.',
      beforeImg: 'transformations/marek_before.png',
      afterImg: 'transformations/marek_after.png',
      duration: '6 miesięcy',
      result: '+7 kg mięśni, lepsza postawa',
      story:
        'W końcu zrozumiałem, jak trenować efektywnie. Koniec z bezcelowym machaniem ciężarami. Czysta wiedza i wyniki.',
      rating: 5,
    },
    {
      id: 3,
      clientName: 'Szymon K.',
      beforeImg: 'transformations/szymon_before.png',
      afterImg: 'transformations/szymon_after.png',
      duration: '12 miesięcy',
      result: '-15 kg mięśni, lepsza postawa',
      story: '-18 kg, więcej energii i lepsze samopoczucie',
      rating: 5,
    },
  ];

  @Output() scrollToSection = new EventEmitter<string>();

  scrollToSchedule() {
    this.scrollToSection.emit('book-training');
  }

  trackByFn(index: number, item: Transformation): number {
    return item.id;
  }
}
