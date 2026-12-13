import { InjectionToken } from '@angular/core';

// Lets us inject the browser's localStorage (easy to swap out in tests)
export const BROWSER_STORAGE = new InjectionToken<Storage>('Browser Storage', {
  providedIn: 'root',
  factory: () => localStorage
});
