import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Observable } from 'rxjs';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule, MatToolbarModule, MatIconModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit {
  @Output() scrollToSection = new EventEmitter<string>();

  navLinks = [
    { id: 'achievements', label: 'Osiągnięcia' },
    { id: 'transformations', label: 'Przemiany' },
    { id: 'gallery', label: 'Galeria' },
    { id: 'about', label: 'O mnie' },
    { id: 'book-training', label: 'Umów trening' },
    { id: 'contacts', label: 'Kontakt' },
  ];

  isMenuOpen: boolean = false;

  public activeSection$!: Observable<string>;

  private scrollService = inject(ScrollService);

  ngOnInit(): void {
    this.activeSection$ = this.scrollService.activeSection$;
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  onLinkClick(sectionId: string): void {
    if (this.isMenuOpen) {
      this.isMenuOpen = false;
    }
    this.scrollToSection.emit(sectionId);
  }

  onLogoCliked() {
    this.scrollToSection.emit('hero');
  }
}
