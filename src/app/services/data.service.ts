import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, Subject, map, catchError, of, retry, delay } from 'rxjs';

export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
}

export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  // Using Signals for reactive state management
  private _users = signal<User[]>([]);
  private _loading = signal<boolean>(false);
  private _error = signal<string | null>(null);

  // Traditional RxJS subjects for demonstration
  private userSubject = new BehaviorSubject<User[]>([]);
  private messageSubject = new Subject<string>();

  // Public signals (readonly)
  users = this._users.asReadonly();
  loading = this._loading.asReadonly();
  error = this._error.asReadonly();

  // Public observables
  users$ = this.userSubject.asObservable();
  messages$ = this.messageSubject.asObservable();

  private apiUrl = 'https://jsonplaceholder.typicode.com';

  constructor(private http: HttpClient) {
    this.loadUsers();
  }

  // Load users from API
  loadUsers(): void {
    this._loading.set(true);
    this._error.set(null);

    this.http.get<User[]>(`${this.apiUrl}/users`)
      .pipe(
        retry(2),
        delay(500), // Simulate loading time
        catchError(error => {
          this._error.set('Failed to load users');
          return of([]);
        })
      )
      .subscribe(users => {
        this._users.set(users);
        this.userSubject.next(users);
        this._loading.set(false);
      });
  }

  // Get user by ID
  getUserById(id: number): Observable<User | undefined> {
    return this.http.get<User>(`${this.apiUrl}/users/${id}`)
      .pipe(
        catchError(() => of(undefined))
      );
  }

  // Get posts by user
  getPostsByUser(userId: number): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.apiUrl}/posts`)
      .pipe(
        map(posts => posts.filter(post => post.userId === userId)),
        catchError(() => of([]))
      );
  }

  // Add user
  addUser(user: Omit<User, 'id'>): void {
    const newUser: User = {
      id: Math.max(...this._users().map(u => u.id), 0) + 1,
      ...user
    };
    
    this._users.update(users => [...users, newUser]);
    this.userSubject.next(this._users());
    this.sendMessage(`User ${newUser.name} added successfully!`);
  }

  // Update user
  updateUser(updatedUser: User): void {
    this._users.update(users => 
      users.map(user => user.id === updatedUser.id ? updatedUser : user)
    );
    this.userSubject.next(this._users());
    this.sendMessage(`User ${updatedUser.name} updated successfully!`);
  }

  // Delete user
  deleteUser(id: number): void {
    const userToDelete = this._users().find(u => u.id === id);
    this._users.update(users => users.filter(user => user.id !== id));
    this.userSubject.next(this._users());
    
    if (userToDelete) {
      this.sendMessage(`User ${userToDelete.name} deleted successfully!`);
    }
  }

  // Send message for notifications
  sendMessage(message: string): void {
    this.messageSubject.next(message);
  }

  // Search users
  searchUsers(query: string): Observable<User[]> {
    return this.users$.pipe(
      map(users => users.filter(user => 
        user.name.toLowerCase().includes(query.toLowerCase()) ||
        user.email.toLowerCase().includes(query.toLowerCase())
      ))
    );
  }
}