import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login-form',
  imports: [
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './login-form.html',
  styleUrl: './login-form.css',
})
export class LoginForm {

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('',[Validators.required, Validators.minLength(8)])
  });

  errorMsg = '';
  showPassword = false;

  constructor(private router: Router){}

  get email(){
    return this.loginForm.get('email');
  }

  get password(){
    return this.loginForm.get('password');
  }

  onLogin(){
    if(this.loginForm.invalid){
      this.loginForm.markAllAsTouched();
      return;
    }

    const {email, password} = this.loginForm.value;

    if(email === 'admin@gmail.com' && password === '1234'){
      this.router.navigate(['/dashboard']);
    }
    else{
      this.errorMsg = '❌ Invalid email or password!';
    }
  }

  togglePassword(){
    this.showPassword = !this.showPassword;
  }

}
