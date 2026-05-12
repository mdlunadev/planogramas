// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { RouterTestingModule } from '@angular/router/testing';
// import { MAuthTokenService } from '@mercadona/core/auth-token';
// import { PLANOGRAMA } from 'app/api/mocks/test/mocks-planogrma';
// import { CommonTranslateTestingModule } from 'app/core/testing-utils/common-translate-testing.module';
// import { MAuthTokenServiceStub } from 'app/core/testing-utils/stub-mauthtoken-serviece';
// import { NewPlanogramComponent } from './new-planogram.component';

// describe('NewPlanogramComponent', () => {
//   let component: NewPlanogramComponent;
//   let fixture: ComponentFixture<NewPlanogramComponent>;
//   // let dialogService: MDialogService;
//   //const dragDropEventFactory = new DragDropEventFactory<any>();

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       declarations: [NewPlanogramComponent],
//       imports: [CommonTranslateTestingModule, RouterTestingModule.withRoutes([])],
//       providers: [
//         {
//           provide: MAuthTokenService,
//           useClass: MAuthTokenServiceStub
//         }
//       ]
//     }).compileComponents();
//   });

//   beforeEach(() => {
//     fixture = TestBed.createComponent(NewPlanogramComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });

//   // it('when call onInit should create connectDrag and modulosContainer equal PLANOGRAMA', () => {
//   //   const spy = spyOn(component, 'connectDrag');
//   //   component.ngOnInit();
//   //   expect(spy).toHaveBeenCalled();
//   //   expect(component.modulosContainer).toEqual(PLANOGRAMA);
//   // });

//   it('should delete object array modulosContainer and call connectDrag', () => {
//     component.modulosContainer = [];

//     const spy = spyOn(component, 'connectDrag');
//     component.deleteModulo(0);
//     expect(component.modulosContainer).toEqual([]);
//     expect(spy).toHaveBeenCalled();
//   });

//   it('should delete object array modulosContainer.baldas and call connectDrag', () => {
//     component.modulosContainer = PLANOGRAMA.modulos;

//     const spy = spyOn(component, 'connectDrag');
//     component.deleteBalda(0, 0);
//     expect(component.modulosContainer[0].agujeros).toEqual([]);
//     expect(spy).toHaveBeenCalled();
//   });

//   it('should delete object', () => {
//     const expectedRacks = ['r-0'];
//     const expectedSupports = ['s-0-0'];

//     component.modulosContainer = PLANOGRAMA.modulos;

//     component.connectDrag();
//     expect(component.connectedToRacks).toEqual(expectedRacks);
//     expect(component.connectedToSupports).toEqual(expectedSupports);
//   });
// });
