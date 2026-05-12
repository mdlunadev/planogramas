import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Modulo } from 'app/api/models';

@Component({
  selector: 'app-rack-paginator',
  templateUrl: './rack-paginator.component.html',
  styleUrls: ['./rack-paginator.component.scss']
})
export class RackPaginatorComponent {
  @Input() modulosContainer: Modulo[] = [];
  @Input() itemInView: boolean[] = [];
  @Output() scrollPagination = new EventEmitter();

  trackByFnModule = (index: number, item: Modulo) => item;
}
