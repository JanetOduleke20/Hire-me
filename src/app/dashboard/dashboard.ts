import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

interface JwtPayload  {
  user_id:Number,
  email:String,
  first_name:String,
  role:String,
  iat:Number,
  exp:Number,
}

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit{

  user:String = "";
  payload:any;
  private _http = inject(HttpClient);
  private _router = inject(Router);

  ngOnInit(): void {
    // Get the token from the localStorage

    const token = localStorage['token'];
    if (token) {
      this.payload = jwtDecode<JwtPayload>(token);
      this.user = this.payload.first_name;
    }
  }

  logout() {
    localStorage.removeItem('token'); //remove from localStorage

    this._http.post('http://localhost/HireMe/auth/logout', {customer_id: this.payload.user_id})
    .subscribe(response => {
      // route the user to the home page
      this._router.navigate(['/login']);
    })
  }


}
