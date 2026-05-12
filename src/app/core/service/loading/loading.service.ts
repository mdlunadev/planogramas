import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { distinctUntilChanged } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private pendingLoadings = 0;
  private showLoadingSource = new BehaviorSubject<boolean>(false);

  get showLoading$() {
    return this.showLoadingSource.pipe(distinctUntilChanged());
  }

  constructor() {}

  show() {
    this.pendingLoadings++;
    this.showLoadingSource.next(true);
  }

  hide() {
    this.pendingLoadings--;

    if (this.pendingLoadings <= 0) {
      this.showLoadingSource.next(false);
    }
  }
}
