import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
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
    this.http.post('http://localhost/HireMe/auth/login', this.loginForm.value)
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
