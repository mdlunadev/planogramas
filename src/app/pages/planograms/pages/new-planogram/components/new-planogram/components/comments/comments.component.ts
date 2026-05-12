import { CdkDragDrop } from '@angular/cdk/drag-drop';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Comentario } from 'app/api/models';

@Component({
  selector: 'app-comments',
  templateUrl: './comments.component.html',
  styleUrls: ['./comments.component.scss']
})
export class CommentsComponent implements OnInit {
  @Input() comentario: Comentario[];
  @Input() isGroup = false;
  @Input() esFuerza = false;
  @Output() dropEventComment = new EventEmitter();
  @Output() deleteComment = new EventEmitter<void>();
  idRandom: number;

  constructor() {}
  ngOnInit(): void {
    this.idRandom = Math.floor(Math.random() * (9999 - 1 + 1) + 1);
  }

  onDropEventComment = ($event: CdkDragDrop<Comentario[]>) => {
    this.dropEventComment.emit($event);
  };
}
