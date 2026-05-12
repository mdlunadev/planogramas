// import { Overlay } from '@angular/cdk/overlay';
// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { RouterTestingModule } from '@angular/router/testing';
// import { MDialogService } from '@mercadona/components/dialog';
// import { MSnackbarService } from '@mercadona/components/snackbar';
// import { MAuthTokenService } from '@mercadona/core/auth-token';
// import { MLoggerService } from '@mercadona/core/logger';
// import { MTranslateService } from '@mercadona/core/translate';
// import { CommonTranslateTestingModule } from 'app/core/testing-utils/common-translate-testing.module';
// import { MAuthTokenServiceStub } from 'app/core/testing-utils/stub-mauthtoken-serviece';
// import { MLoggerServiceStub } from 'app/core/testing-utils/stub-mlogger-service';
// import { NewPlanogramMenuComponent } from './new-planogram-menu.component';

// describe('NewPlanogramMenuComponent', () => {
//   let component: NewPlanogramMenuComponent;
//   let fixture: ComponentFixture<NewPlanogramMenuComponent>;

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       imports: [CommonTranslateTestingModule, RouterTestingModule.withRoutes([])],
//       declarations: [NewPlanogramMenuComponent],
//       providers: [
//         {
//           provide: MLoggerService,
//           useClass: MLoggerServiceStub
//         },
//         {
//           provide: MAuthTokenService,
//           useClass: MAuthTokenServiceStub
//         },
//         MTranslateService,
//         MSnackbarService,
//         MDialogService,
//         MSnackbarService,
//         Overlay
//       ]
//     }).compileComponents();
//   });

//   beforeEach(() => {
//     fixture = TestBed.createComponent(NewPlanogramMenuComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });
