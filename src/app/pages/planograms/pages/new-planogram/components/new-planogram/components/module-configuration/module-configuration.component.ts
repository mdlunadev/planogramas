import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Modulo } from 'app/api/models';

@Component({
  selector: 'app-module-configuration',
  templateUrl: './module-configuration.component.html',
  styleUrls: ['./module-configuration.component.scss']
})
export class ModuleConfigurationComponent {
  @Input() modulo: Modulo;
  @Input() idxModulo: number;
  @Input() isEditMode: boolean;
  @Output() addLibres = new EventEmitter();
  @Output() deleteLibre = new EventEmitter();
  @Output() showCentimeter = new EventEmitter<boolean>();

  trackByFn = (index: number, item: { id: number; name: string }) => item;
}
