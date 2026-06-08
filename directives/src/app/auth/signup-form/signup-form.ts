import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-signup-form',
  imports: [
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './signup-form.html',
  styleUrl: './signup-form.css',
})
export class SignupForm {

  signupForm = new FormGroup({
    name: new FormControl('',[Validators.required, Validators.minLength(5)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(4)]),
    confirmPassword: new FormControl('', Validators.required)
  },{ validators: this.passwordMatchValidator }); // ← custom validator!

  successMsg = '';
  showPassword = false;

  constructor(private router:Router){}

  get name(){
    return this.signupForm.get('name');
  }

  get email(){
    return this.signupForm.get('email');
  }

  get password(){
    return this.signupForm.get('password');
  }

  get confirmPassword(){
    return this.signupForm.get('confirmPassword');
  }

  passwordMatchValidator(form: any){
    const password = form.get('password').value;
    const confirmPassword = form.get('confirmPassword').value;

    if(password !== confirmPassword){
      return { passwordMismatch: true };
    }
    return null;
  }

  onSignup(){
    if(this.signupForm.invalid){
      this.signupForm.markAllAsTouched();
      return;
    }

    this.successMsg =  `✅ Account created for ${this.signupForm.value.name}!`;

    setTimeout(() => {
      this.router.navigate(['/login-form']);
    },2000);
  }

  togglePassword(){
    this.showPassword = !this.showPassword;
  }

}
