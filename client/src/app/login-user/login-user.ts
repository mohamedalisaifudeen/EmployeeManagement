import { Component } from '@angular/core';
import {AuthService} from '../service/auth-service';
import {HttpClient} from '@angular/common/http';
import {tap} from 'rxjs/operators';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-login-user',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './login-user.html',
  styleUrl: './login-user.css',
})
export class LoginUser {
   date:Date=new Date();
   year:number=this.date.getFullYear();
   loginFrm=new FormBuilder();

  formLogin=this.loginFrm.group({

    username: ['', Validators.required],
    password: ['', Validators.required],

  });

   constructor(private oauthService:AuthService) {}
  login(){
     console.log("Clicked")
    this.oauthService.login(
      this.formLogin.value.username!,
      this.formLogin.value.password!,
      )
      .then(()=> alert("logged in successfully"))
      .catch(err=>{alert(err)});
  }

}
