import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LoadingService } from 'app/core/service/loading/loading.service';

@Component({
  selector: 'app-loading',
  templateUrl: './loading.component.html',
  styles: [],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoadingComponent {
  readonly showLoading$ = this.loadingService.showLoading$;

  constructor(private loadingService: LoadingService) {}
}
