import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private _loading = signal<boolean>(false);
  private _loadingCount = signal<number>(0);

  loading = this._loading.asReadonly();

  show(): void {
    this._loadingCount.update(count => count + 1);
    this._loading.set(true);
  }

  hide(): void {
    this._loadingCount.update(count => Math.max(0, count - 1));
    
    if (this._loadingCount() === 0) {
      this._loading.set(false);
    }
  }

  forceHide(): void {
    this._loadingCount.set(0);
    this._loading.set(false);
  }
}