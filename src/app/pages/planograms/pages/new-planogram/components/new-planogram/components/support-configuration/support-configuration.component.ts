import { Component, Input } from '@angular/core';
import { Libre, Modulo } from 'app/api/models';

@Component({
  selector: 'app-support-configuration',
  templateUrl: './support-configuration.component.html',
  styleUrls: ['./support-configuration.component.scss']
})
export class SupportConfigurationComponent {
  @Input() styleClass: string;
  @Input() modulo: Modulo;
  @Input() idxSupport: number;
  @Input() isEditMode: boolean;
  @Input() hasBarraFuerzaBase = false;

  trackByFnLibre = (index: number, item: Libre) => item;
}
