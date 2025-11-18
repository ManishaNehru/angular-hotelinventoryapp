import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpHeaders
} from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

@Injectable()
export class RequestInterceptor implements HttpInterceptor {

  constructor() {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    console.log('interceptor request:',request);
  
    if(request.method === 'POST'){
      const newRequest = request.clone(
        {
          headers:new HttpHeaders({token:'fjghjbjgkjgkjg'})
        }
      )
      return next.handle(newRequest);
    }
   
    return next.handle(request).pipe(
      catchError((err)=>{
        console.log("intercept error:",err);
        return throwError(err)
      })
    );
  }
}
