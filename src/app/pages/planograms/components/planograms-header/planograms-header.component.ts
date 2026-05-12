import { Component } from '@angular/core';
import { AuthenticationService } from 'app/core/service/auth/autentication.service';

@Component({
  selector: 'app-planograms-header',
  templateUrl: './planograms-header.component.html',
  styleUrls: ['./planograms-header.component.scss']
})
export class PlanogramsHeaderComponent {
  constructor(private authService: AuthenticationService) {}

  logoout = () => this.authService.logoout();
}
