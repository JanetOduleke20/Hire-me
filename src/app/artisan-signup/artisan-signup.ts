import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-artisan-signup',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './artisan-signup.html',
  styleUrl: './artisan-signup.css'
})
export class ArtisanSignup implements OnInit{
   ngOnInit(): void {
    this.users = localStorage['users'] ? JSON.parse(localStorage['users']) : []; //Checks if the  localStorage contains 'users' before deciding to either parse it or make the array empty
  }

  private http = inject(HttpClient);
  private router = inject(Router);

  private builder = inject(FormBuilder);
  users:any = [];
  sameAs:boolean = false;
  password = "";
  confirm_password = "";

  signupForm = this.builder.group({
    first_name: ["", Validators.required],
    last_name: ["", Validators.required],
    email: ["", [Validators.required, Validators.email]],
    password: ["", [Validators.required, Validators.minLength(8), Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]],
    confirm_password: ["", [Validators.required]],
  })

  message = "";

  register() {
    // Send to Database
    this.http.post('http://localhost/HireMe/artisan/signup', this.signupForm.value)
    .subscribe((response:any) => {
      if (response.status === 200 ) {
        // Direct the user to login
        this.router.navigate(['/artisan/login']);
      } else {
        this.message = response.message;
      }
    })
  }

  confirmPassword() {  
    if (this.confirm_password === this.password) {
      this.sameAs = true;
    }
    console.log(this.sameAs);

    
  }
}
