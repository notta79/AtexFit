import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ScrollService {
  private activeSectionSubject = new BehaviorSubject<string>('hero');
  public activeSection$: Observable<string> =
    this.activeSectionSubject.asObservable();

  setActiveSection(sectionId: string): void {
    if (this.activeSectionSubject.getValue() !== sectionId) {
      this.activeSectionSubject.next(sectionId);
    }
  }
}
