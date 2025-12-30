import {CanActivate, CanActivateFn, Router} from '@angular/router';
import {inject, Injectable} from '@angular/core';
import {AuthService} from './auth-service';


export const loginGuard:CanActivateFn=()=>{
  const tokenService=inject(AuthService);
  const router=inject(Router);

  if(tokenService.isLoggedIn()){
    router.navigate(["/dashboard"])
    return false;
  }
  return true;
}
