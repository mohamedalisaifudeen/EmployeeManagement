import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {LoginUser} from './login-user/login-user';
import {Navbar} from './navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('client');
}

