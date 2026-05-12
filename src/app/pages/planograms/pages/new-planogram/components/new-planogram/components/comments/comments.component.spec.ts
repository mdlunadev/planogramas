// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { CommentsComponent } from './comments.component';

// describe('CommentsComponent', () => {
//   let component: CommentsComponent;
//   let fixture: ComponentFixture<CommentsComponent>;

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       declarations: [CommentsComponent]
//     }).compileComponents();
//   });

//   beforeEach(() => {
//     fixture = TestBed.createComponent(CommentsComponent);
//     component = fixture.componentInstance;
//     component.comentario = {
//       codigo: 12312,
//       comentario: 'Este es un comentario'
//     };
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });

//   it('delete comment', () => {
//     const spy = spyOn(component.eliminarComentario, 'emit');
//     component.deleteComment();
//     expect(spy).toHaveBeenCalled();
//   });
// });
