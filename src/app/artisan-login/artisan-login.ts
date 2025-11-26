import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-artisan-login',
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './artisan-login.html',
  styleUrl: './artisan-login.css'
})
export class ArtisanLogin {
  private http = inject(HttpClient);

  private builder = inject(FormBuilder);
  private router = inject(Router)

  loginForm = this.builder.group({
    email: ["", [Validators.required, Validators.email]],
    password: ["", Validators.required]
  })

  message = "";


  login() {
    // Send to Database
    this.http.post('http://localhost/HireMe/artisan/login', this.loginForm.value)
    .subscribe((response:any) => {
      if (response.status === 200) {
        // Direct to Customer Dashboard
        localStorage.setItem('token', response.token);
        this.router.navigate(['/dashboard']);
        
      }else {
        this.message = response.message;
      }
      
    })

  }
}
