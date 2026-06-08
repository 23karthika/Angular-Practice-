import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  private isLoggedIn = false;
  private username = '';
  private token = '';

  constructor(private router: Router){}

  login(username: string, password: string):boolean{
    if(username === 'admin' && password === '1234'){
      this.isLoggedIn = true;
      this.username = username;
      this.token = 'my-secret-token-123';
      return true;
    }
    return false;
  }

  logout(){
    this.isLoggedIn = false;
    this.username = '';
    this.token = '';
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean{
    return this.isLoggedIn;
  }

  getUsername(): string{
    return this.username;
  }

  getToken(): string{
    return this.token
  }
  
}
