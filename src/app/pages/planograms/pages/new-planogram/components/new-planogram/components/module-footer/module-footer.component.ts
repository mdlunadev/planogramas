import { Component, EventEmitter, HostBinding, Input, Output } from '@angular/core';
import { DomSanitizer, SafeStyle } from '@angular/platform-browser';
import { Modulo } from 'app/api/models';

@Component({
  selector: 'app-module-footer',
  templateUrl: './module-footer.component.html',
  styleUrls: ['./module-footer.component.scss']
})
export class ModuleFooterComponent {
  @Input() idxModulo: number;
  @Input() modulo: Modulo;
  @Input() isEditMode: boolean;
  @Output() changeBase = new EventEmitter();
  bgColor = '';

  @HostBinding('style.background-color')
  get backgroundColor(): SafeStyle {
    return this.domSanitizer.bypassSecurityTrustStyle(this.bgColor);
  }
  constructor(private domSanitizer: DomSanitizer) {}
  trackByFn = (index: number, item: unknown) => item;
}
