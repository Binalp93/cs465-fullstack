import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthenticationService } from '../services/authentication';

// Adds "Authorization: Bearer <token>" to API calls when logged in.
// Login and register calls are skipped because they create the token.
export const jwtInterceptor: HttpInterceptorFn = (request, next) => {
  const authenticationService = inject(AuthenticationService);

  const isAuthAPI =
    request.url.startsWith('http://localhost:3000/api/login') ||
    request.url.startsWith('http://localhost:3000/api/register');

  if (authenticationService.isLoggedIn() && !isAuthAPI) {
    const token = authenticationService.getToken();
    const authReq = request.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
    return next(authReq);
  }

  return next(request);
};
