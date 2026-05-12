import { Component } from '@angular/core';
import { AuthenticationService } from 'app/core/service/auth/autentication.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  constructor(private authService: AuthenticationService) {}

  logoout = () => this.authService.logoout();
}
