// import { HttpClientTestingModule } from '@angular/common/http/testing';
// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { RouterTestingModule } from '@angular/router/testing';
// import { APP_CONFIG } from '@constants';
// import { M_DIALOG_DATA } from '@mercadona/components/dialog';
// import { MLoggerService } from '@mercadona/core/logger';
// import { MTranslateModule, MTranslateService } from '@mercadona/core/translate';
// import { MIconService } from '@mercadona/icons';
// import { TranslocoModule, TranslocoService } from '@ngneat/transloco';
// import { NewPlanogramService } from '@pages/planograms/service/new-planogram.service';
// import { PlanogramService } from '@pages/planograms/service/planogram.service';
// import { ProductService } from '@pages/planograms/service/product.service';
// import { MLoggerServiceStub } from 'app/core/testing-utils/stub-mlogger-service';
// import { ModalProductItemDetailComponent } from './modal-product-item-detail.component';

// describe('ModalProductItemDetailComponent', () => {
//   let component: ModalProductItemDetailComponent;
//   let fixture: ComponentFixture<ModalProductItemDetailComponent>;

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       declarations: [ModalProductItemDetailComponent],
//       imports: [
//         HttpClientTestingModule,
//         TranslocoModule,
//         MTranslateModule.forRoot(APP_CONFIG.language),
//         RouterTestingModule.withRoutes([])
//       ],
//       providers: [
//         MTranslateService,
//         TranslocoService,
//         {
//           provide: MLoggerService,
//           useClass: MLoggerServiceStub
//         },
//         ProductService,
//         PlanogramService,
//         NewPlanogramService,
//         MIconService,
//         { provide: M_DIALOG_DATA, useValue: { create: () => {} } }
//       ]
//     }).compileComponents();
//   });

//   beforeEach(() => {
//     fixture = TestBed.createComponent(ModalProductItemDetailComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });
