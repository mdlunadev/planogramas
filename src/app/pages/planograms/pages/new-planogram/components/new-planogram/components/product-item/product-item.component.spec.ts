// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { PRODUCT } from 'app/api/mocks/mocks-modules-shelves-products-list';
// import { ProductItemComponent } from './product-item.component';

// describe('ProductItemComponent', () => {
//   let component: ProductItemComponent;
//   let fixture: ComponentFixture<ProductItemComponent>;

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       declarations: [ProductItemComponent]
//     }).compileComponents();
//   });

//   beforeEach(() => {
//     fixture = TestBed.createComponent(ProductItemComponent);
//     component = fixture.componentInstance;
//     component.product = PRODUCT;
//     component.indices = [0, 2, 3];
//     component.connectedToProducts = ['12'];
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });

//   it('delete comment', () => {
//     const spy = spyOn(component.deleteComment, 'emit');
//     component.eliminarComentario(1);
//     expect(spy).toHaveBeenCalled();
//   });
// });
