// src/app/apihttp.interceptor.ts
import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpHeaders,
  HttpParams
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class ApihttpInterceptor implements HttpInterceptor {

  constructor() {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    // Add custom header
    const updateHeaders = new HttpHeaders({
      'authorization': 'adfasdfasdfasdfasdasdfa'  // ✅ Fixed typo from 'authorizaio'
    });

    // Add custom query params
    const logocompany = new HttpParams().set("Role", "admin");

    // Clone the request with headers and params
    const cloneRequest = request.clone({ headers: updateHeaders, params: logocompany });

    return next.handle(cloneRequest);
  }
}
