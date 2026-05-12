import { Component, Input } from '@angular/core';
import { ProductStatusEnum } from '@pages/planograms/config/conversion-planogram-type';

@Component({
  selector: 'app-product-status',
  templateUrl: './product-status.component.html',
  styleUrls: ['./product-status.component.scss']
})
export class ProductStatusComponent {
  @Input()
  status: string;
  @Input()
  isDuplicate: boolean;
  productStatusEnum = ProductStatusEnum;
}
