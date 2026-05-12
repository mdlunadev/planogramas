import { Component } from '@angular/core';
import { addBoldSvg } from '@mercadona/icons/svg';
import { MIconService } from '@mercadona/icons';

@Component({
  selector: 'app-maintenance',
  templateUrl: './maintenance.component.html',
  styleUrls: ['./maintenance.component.scss']
})
export class MaintenanceComponent {
  constructor(private iconService: MIconService) {
    iconService.registerIcon(addBoldSvg);
  }
}
