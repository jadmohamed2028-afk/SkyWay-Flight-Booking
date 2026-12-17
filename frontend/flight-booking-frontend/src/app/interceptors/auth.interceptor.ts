
import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler
} from '@angular/common/http';

import { AuthService } from '../services/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private authService: AuthService) { }

  intercept(req: HttpRequest<any>, next: HttpHandler) {

    const token = this.authService.getToken();

    if (token && req.url.includes('/api/flights')) {

      const authReq = req.clone({
        setHeaders: {
          Authorization: 'Basic ' + token
        }
      });

      return next.handle(authReq);
    }

    return next.handle(req);
  }
}
