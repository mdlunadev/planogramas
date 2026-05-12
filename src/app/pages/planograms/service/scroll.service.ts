import { Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root'
})
export class ScrollService {
  scrollToElementById(id: string) {
    const element = this.getElementById(id);
    this.scrollToElement(element ? element : null);
  }

  private getElementById(id: string): HTMLElement | null {
    const element = document.getElementById(id);
    return element;
  }

  scrollToElement(element: HTMLElement | null) {
    if (!element) return;
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
