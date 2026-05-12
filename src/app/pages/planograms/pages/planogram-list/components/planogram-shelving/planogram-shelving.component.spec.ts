import { Overlay } from '@angular/cdk/overlay';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MDialogService } from '@mercadona/components/dialog';
import { MAuthTokenService } from '@mercadona/core/auth-token';
import { PlanogramService } from '@pages/planograms/service/planogram.service';
import { AuthenticationService } from 'app/core/service/auth/autentication.service';
import { MAuthTokenServiceStub } from 'app/core/testing-utils/stub-mauthtoken-serviece';
import { PlanogramShelvingComponent } from './planogram-shelving.component';

describe('PlanogramShelvingComponent', () => {
  let component: PlanogramShelvingComponent;
  let fixture: ComponentFixture<PlanogramShelvingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PlanogramShelvingComponent],
      imports: [HttpClientTestingModule],
      providers: [
        MDialogService,
        Overlay,
        PlanogramService,
        AuthenticationService,
        {
          provide: MAuthTokenService,
          useClass: MAuthTokenServiceStub
        }
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlanogramShelvingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
