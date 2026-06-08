import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth } from '../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [
    FormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  username = '';
  password = '';
  errorMsg = '';

  constructor(private authService: Auth, private router: Router){}

  onLogin(){
    const success = this.authService.login(this.username, this.password);

    if(success){
      this.router.navigate(['/dashboard']);
    }
    else{
      this.errorMsg = '❌ Invalid username or password!';
    }
  }
}
