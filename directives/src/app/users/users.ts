import { CommonModule, NgClass } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Api } from '../services/api';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-users',
  imports: [
    NgClass,
    CommonModule,
    FormsModule
  ],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users implements OnInit{

  posts: any[] = [];
  loading = false;
  message = '';
  messageType = ''; //success or error

  //for create form
  newPost = {
    title: '',
    body: '',
    userId: 1
  };

  constructor(private apiService:Api){}

  ngOnInit(){
    this.loadPosts();
  }

  loadPosts(){
    this.loading = true;
    this.apiService.getPosts().subscribe({
      next: (data: any) => {
        this.posts = data.slice(0,10); //only first 10 posts
        this.loading = false;
      },
      error: (err) => {
        this.showMessage('Failed to load posts!', 'error');
        this.loading = false;
      }
    });
  }

  createPost(){
    if(!this.newPost.title || !this.newPost.body){
      this.showMessage('Title and body are required!', 'error');
      return;
    }

    this.apiService.createPost(this.newPost).subscribe({
      next: (data: any) => {
        //add to top of list
        this.posts.unshift(data);
        this.newPost = {
          title: '',
          body: '',
          userId: 1
        }; // reset form
        this.showMessage('✅ Post created successfully!', 'success');
      },
      error: () => {
        this.showMessage('❌ Failed to create post!', 'error');
      }
    });
  }

  //delete
  deletePost(id: number){
    this.apiService.deletePost(id).subscribe({
      next: () => {
        this.posts = this.posts.filter(p => p.id !== id);
        this.showMessage('🗑️ Post deleted successfully!', 'success');
      },
      error: () => {
        this.showMessage('❌ Failed to delete post!', 'error');
      }
    });
  }

  //helper
  showMessage(msg: string, type: string){
    this.message = msg;
    this.messageType = type;
    //auto hide after 3 seconds
    setTimeout(() => this.message= '', 3000);
  }
  

}
