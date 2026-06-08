import { Component } from '@angular/core';
import { Auth } from '../services/auth';
import { Router } from '@angular/router';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [
    TitleCasePipe
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  
  username='';

  constructor(private authService: Auth, private router: Router){}

  ngOnInit(){
    this.username = this.authService.getUsername();
  }

  logout(){
    this.authService.logout();
  }

}
