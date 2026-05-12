import { Component, OnDestroy, OnInit } from '@angular/core';
import { APP_CONFIG } from '@constants';
import { MTranslateService } from '@mercadona/core/translate';
import { Subscription } from 'rxjs';
import { distinctUntilChanged, filter } from 'rxjs/operators';
import { AuthenticationService } from './core/service/auth/autentication.service';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {
  private subs = new Subscription();

  constructor(private mTranslateService: MTranslateService, private authenticationService: AuthenticationService) {}

  ngOnInit(): void {
    this.subs.add(
      this.authenticationService.locale$
        .pipe(
          filter((userLocale) => Boolean(userLocale)),
          distinctUntilChanged()
        )
        .subscribe((userLocale) => {
          if (userLocale === 'pt_PT') {
            this.mTranslateService.setActiveLang('pt');
          } else {
            this.mTranslateService.setActiveLang(APP_CONFIG.language.defaultLanguage);
          }
        })
    );
  }
  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
