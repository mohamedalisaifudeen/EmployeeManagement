import {CanActivate, CanActivateFn, Router} from '@angular/router';
import {AuthService} from './auth-service';
import {inject} from '@angular/core';

export const authGuard:CanActivateFn=()=>{
  const tokenService=inject(AuthService);
  const router=inject(Router);

  if(!tokenService.isLoggedIn()){
    router.navigate(['/login']);
    return false;
  }
  return true;
}
