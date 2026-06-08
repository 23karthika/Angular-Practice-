import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Api {

  private baseUrl = 'https://jsonplaceholder.typicode.com';

  constructor(private http: HttpClient){}

  getUsers(){
    return this.http.get(`${this.baseUrl}/users`);
  }

  getUsersById(id: number){
    return this.http.get(`${this.baseUrl}/users/${id}`);
  }

  getPosts(){
    return this.http.get(`${this.baseUrl}/posts`);
  }

  createPost(post: any){
    return this.http.post(`${this.baseUrl}/posts`,post);
  }

  deletePost(id: number){
    return this.http.delete(`${this.baseUrl}/posts/${id}`);
  }
  
}
