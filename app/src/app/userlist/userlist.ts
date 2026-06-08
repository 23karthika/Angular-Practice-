import { Component, OnInit } from '@angular/core';
import { UserService } from '../userservice';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-userlist',
  imports: [CommonModule, FormsModule],
  templateUrl: './userlist.html',
  styleUrl: './userlist.css',
})
export class Userlist implements OnInit {

  users: any[] = [];
  updatedCount = 0;
  addedCount = 0;

  // Add form
  showAddForm = false;
  newName = '';
  newEmail = '';

  // Edit form
  editingId: number | null = null;
  editName = '';
  editEmail = '';

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getUsers().subscribe(data => {
      this.users = data;
    });
  }

  getInitials(name: any): string {
    return String(name).slice(0, 2).toUpperCase();
  }

  // ── Add ──
  openAddForm() {
    this.showAddForm = true;
    this.newName = '';
    this.newEmail = '';
  }

  confirmAdd() {
    if (!this.newName.trim()) return;
    const newUser = {
      id: Date.now(),
      name: this.newName.trim(),
      email: this.newEmail.trim()
    };
    this.userService.addUser(newUser).subscribe(() => {
      this.users = [...this.users, newUser];
      this.addedCount++;
      this.showAddForm = false;
    });
  }

  cancelAdd() {
    this.showAddForm = false;
  }

  // ── Update ──
  startEdit(user: any) {
    this.editingId = user.id;
    this.editName = user.name;
    this.editEmail = user.email || '';
  }

  confirmUpdate(user: any) {
    if (!this.editName.trim()) return;
    const updatedUser = {
      ...user,
      name: this.editName.trim(),
      email: this.editEmail.trim()
    };
    this.userService.updateUser(user.id, updatedUser).subscribe(() => {
      this.users = this.users.map(u => u.id === user.id ? updatedUser : u);
      this.updatedCount++;
      this.editingId = null;
    });
  }

  cancelEdit() {
    this.editingId = null;
  }

  // ── Delete ──
  deleteUser(id: number) {
    this.userService.deleteUser(id).subscribe(() => {
      this.users = this.users.filter(u => u.id !== id);
    });
  }
}