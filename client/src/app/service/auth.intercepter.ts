import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpErrorResponse
} from '@angular/common/http';
import {BehaviorSubject, catchError, filter, from, Observable, switchMap, take, throwError} from 'rxjs';
import {AuthService} from './auth-service';
import {Auth} from './auth';
import {Inject, Injectable, PLATFORM_ID} from '@angular/core';
import * as Console from 'console';
import {isPlatformBrowser} from '@angular/common';
import {OAuthService} from 'angular-oauth2-oidc';

@Injectable()

export class AuthIntercepter implements HttpInterceptor{
  private isRefreshing=false;
  private refreshTokenSubject=new BehaviorSubject<string|null>(null);

  constructor(private oAuthService:OAuthService,private authService:AuthService) {}
  intercept(req: HttpRequest<any>, next: HttpHandler) {
    if (req.url.includes('/oauth/token')) {
      return next.handle(req);
    }
    
    const token = this.oAuthService.getAccessToken();
    let authReq=req;
    if (token) {
      authReq=this.addToken(req,token);
      // return next.handle(authReq);
    }
    return next.handle(authReq).pipe(
      catchError(err =>{
        if(err instanceof HttpErrorResponse && err.status===401){
          return this.handle401Error(authReq,next)
        }
        return  throwError(()=> err);
      })
    );
  }

  private addToken(req:HttpRequest<any>,token:string):HttpRequest<any>{
    return req.clone(
      {        setHeaders:{
          Authorization:`Bearer ${token}`
        }
      });
  }

  public handle401Error(req:HttpRequest<any>,next:HttpHandler){
    console.log("Reached the handle 401 method ")
    if(!this.isRefreshing){
      this.isRefreshing=true;

      return from(this.authService.refreshToken()).pipe(
        switchMap(()=>{
          this.isRefreshing=false;
          const newToken=this.authService.getAccesssToken();
          console.log("Current Token is",newToken)
          return next.handle(this.addToken(req,newToken))
        }),
        catchError(err=>{
          this.isRefreshing=false;
          this.oAuthService.logOut();
          return throwError(()=>err);
        })
      )
    }else{
      return throwError(()=> new Error("Token refresh happening "))
    }
  }



}
