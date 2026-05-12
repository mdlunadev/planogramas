import { DOCUMENT } from '@angular/common';
import { Component, Inject, isDevMode, OnDestroy, OnInit } from '@angular/core';
import { AuthenticationService } from 'app/core/service/auth/autentication.service';

@Component({
  selector: 'app-planogram',
  templateUrl: './planogram.component.html'
})
export class PlanogramComponent implements OnInit, OnDestroy {
  hasPermission: boolean;
  isDevMode = isDevMode;

  constructor(@Inject(DOCUMENT) private document: Document, private authService: AuthenticationService) {}

  ngOnInit(): void {
    this.document.body.classList.add('planogram-theme');
    this.hasPermission = this.authService.hasPersmissonPlanograms;
  }
  ngOnDestroy(): void {
    this.document.body.classList.remove('planogram-theme');
  }
  logoout = () => this.authService.logoout();
}
