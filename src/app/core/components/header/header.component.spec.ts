import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAuthTokenService } from '@mercadona/core/auth-token';
import { MIconService } from '@mercadona/icons';
import { AuthenticationService } from 'app/core/service/auth/autentication.service';
import { CommonTestingModule } from 'app/core/testing-utils/common-testing.module';
import { MAuthTokenServiceStub } from 'app/core/testing-utils/stub-mauthtoken-serviece';
import { of } from 'rxjs';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;

  let service: AuthenticationService;

  // eslint-disable-next-line jasmine/no-unsafe-spy
  const serviceSpy = jasmine.createSpyObj('Service', {
    getAuthTokenUser: of({ user: 'e_mdluna', email: 'e_mdluna@mercadona.com' })
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HeaderComponent],
      imports: [CommonTestingModule],
      providers: [
        MIconService,
        AuthenticationService,
        {
          provide: MAuthTokenService,
          useClass: MAuthTokenServiceStub
        }
      ]
    })
      .overrideComponent(HeaderComponent, {
        set: {
          providers: [{ provide: HeaderComponent, useValue: serviceSpy }]
        }
      })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(AuthenticationService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call the logoout method of the service', () => {
    const spy = spyOn(service, 'logoout');
    component.logoout();
    expect(spy).toHaveBeenCalled();
  });
});
