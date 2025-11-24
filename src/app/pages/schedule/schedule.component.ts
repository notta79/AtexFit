import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ConfirmationDialogComponent } from './ui/confirmation-dialog/confirmation-dialog.component';
import { MatDialog } from '@angular/material/dialog';

type DayOfWeek =
  | 'Poniedziałek'
  | 'Wtorek'
  | 'Środa'
  | 'Czwartek'
  | 'Piątek'
  | 'Sobota'
  | 'Niedziela';

interface ScheduleItem {
  time: string;
  day: DayOfWeek;
  classTitle: string;
  isGroup: boolean;
  available: boolean;
}

@Component({
  selector: 'app-schedule',
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatButtonToggleModule,
  ],
  templateUrl: './schedule.component.html',
  styleUrl: './schedule.component.scss',
})
export class ScheduleComponent {
  private dialog = inject(MatDialog);
  days: DayOfWeek[] = [
    'Poniedziałek',
    'Wtorek',
    'Środa',
    'Czwartek',
    'Piątek',
    'Sobota',
    'Niedziela',
  ];
  selectedDay: DayOfWeek | 'all' = 'Poniedziałek';

  weeklySchedule: ScheduleItem[] = [
    {
      time: '09:00 - 10:00',
      day: 'Poniedziałek',
      classTitle: 'Joga FLOW',
      isGroup: true,
      available: true,
    },
    {
      time: '18:00 - 19:00',
      day: 'Poniedziałek',
      classTitle: 'HIIT Cardio',
      isGroup: true,
      available: true,
    },
    {
      time: '19:00 - 20:00',
      day: 'Poniedziałek',
      classTitle: 'Trening Personalny',
      isGroup: false,
      available: false,
    },

    {
      time: '10:00 - 11:00',
      day: 'Wtorek',
      classTitle: 'Full Body Workout',
      isGroup: true,
      available: true,
    },
    {
      time: '18:30 - 19:30',
      day: 'Wtorek',
      classTitle: 'Pilates Core',
      isGroup: true,
      available: true,
    },

    {
      time: '09:00 - 10:00',
      day: 'Środa',
      classTitle: 'Trening Personalny',
      isGroup: false,
      available: true,
    },
    {
      time: '17:00 - 18:00',
      day: 'Środa',
      classTitle: 'Kettlebell Power',
      isGroup: true,
      available: false,
    },

    {
      time: '19:00 - 20:00',
      day: 'Czwartek',
      classTitle: 'Trening Funkcjonalny',
      isGroup: true,
      available: true,
    },

    {
      time: '17:00 - 18:00',
      day: 'Piątek',
      classTitle: 'Mobilność i Stretching',
      isGroup: true,
      available: true,
    },

    {
      time: '10:00 - 11:00',
      day: 'Sobota',
      classTitle: 'Trening Personalny',
      isGroup: false,
      available: true,
    },
  ];

  get filteredSchedule(): ScheduleItem[] {
    if (this.selectedDay === 'all') {
      return this.weeklySchedule.sort((a, b) => {
        const dayA = this.days.indexOf(a.day);
        const dayB = this.days.indexOf(b.day);
        if (dayA !== dayB) return dayA - dayB;
        return a.time.localeCompare(b.time);
      });
    }
    return this.weeklySchedule.filter((item) => item.day === this.selectedDay);
  }

  bookSlot(item: ScheduleItem): void {
    if (!item.available) {
      alert('Ten termin jest niestety zajęty.');
      return;
    }

    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '450px',
      data: item,
    });

    dialogRef
      .afterClosed()
      .subscribe(
        (result: {
          confirmed: any;
          slotData: any;
          clientData: { clientName: any };
        }) => {
          if (result && result.confirmed) {
            const fullBookingData = {
              slot: result.slotData,
              client: result.clientData,
            };

            console.log('Finalne Dane do Wysyłki na Serwer:', fullBookingData);
          }
        }
      );
  }
}
