import { Component } from '@angular/core';
import {Navbar} from '../navbar/navbar';
import { Observable } from 'rxjs';

import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [Navbar,CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  data:Observable<any>;
  constructor(private http:HttpClient) {
    this.data=this.http.get("http://localhost:8080/GetEmployeeCount");
  }
}
