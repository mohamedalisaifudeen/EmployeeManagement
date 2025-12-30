import { Routes } from '@angular/router';
import {LoginUser} from './login-user/login-user';
import {Dashboard} from './dashboard/dashboard';
import {EmployeeManagementPage} from './employee-management-page/employee-management-page';
import {authGuard} from './service/auth_guard';
import {loginGuard} from './service/login_guard';


export const routes: Routes = [
  {
    path: 'login',
    component: LoginUser,
    title: 'Login',
    canActivate:[loginGuard]
  },
  {
    path: 'dashboard',
    component: Dashboard,
    title: 'DashBoard',
    canActivate:[authGuard]
  },
  {
    path: 'empManagement',
    loadComponent: () =>
      import('./employee-management-page/employee-management-page')
        .then(m => m.EmployeeManagementPage),
    title: 'Employee Management',
    // canActivate:[authGuard]

  }
];
