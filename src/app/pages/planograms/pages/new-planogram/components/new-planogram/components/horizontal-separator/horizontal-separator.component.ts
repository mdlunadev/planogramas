import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-horizontal-separator',
  templateUrl: './horizontal-separator.component.html',
  styleUrls: ['./horizontal-separator.component.scss']
})
export class HorizontalSeparatorComponent {
  @Output() deleteSeparator = new EventEmitter<void>();
  @Input() isEditMode: boolean;

  constructor() {}
}
