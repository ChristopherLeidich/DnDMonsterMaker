import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private auth: AuthService) { }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // const token = this.auth.getToken();
    if (localStorage.getItem(this.auth.TOKEN_KEY)) {
      const authReq = req.clone({ setHeaders: { Authorization: `Bearer ${localStorage.getItem(this.auth.TOKEN_KEY)}` } });
      return next.handle(authReq);
    }
    return next.handle(req);
  }
}
