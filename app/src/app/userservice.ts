import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
    private apiUrl = 'https://jsonplaceholder.typicode.com/users';

    constructor(private http: HttpClient){}

    addUser(user: any) : Observable<any>{
        return this.http.post(this.apiUrl,user);
    }

    getUsers() : Observable<any>{
        return this.http.get<any[]>(this.apiUrl);
    }

    updateUser(id: number, user: any): Observable<any>{
        return this.http.put(`${this.apiUrl}/${id}`, user);
    }

    deleteUser(id: number): Observable<any>{
        return this.http.delete(`${this.apiUrl}/${id}`);
    }
}
