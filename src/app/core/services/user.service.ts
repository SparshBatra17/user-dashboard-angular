import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User, RoleCount } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private usersSubject = new BehaviorSubject<User[]>([]);
  public users$: Observable<User[]> = this.usersSubject.asObservable();
  
  private roleCountSubject = new BehaviorSubject<RoleCount>({
    Admin: 0,
    Editor: 0,
    Viewer: 0
  });
  public roleCount$: Observable<RoleCount> = this.roleCountSubject.asObservable();

  private users: User[] = [];
  private nextId = 1;

  constructor() {
    this.addInitialUsers();
  }

  private addInitialUsers(): void {
    const initialUsers: User[] = [
      { id: this.nextId++, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
      { id: this.nextId++, name: 'Jane Smith', email: 'jane@example.com', role: 'Editor' },
      { id: this.nextId++, name: 'Bob Johnson', email: 'bob@example.com', role: 'Viewer' },
      { id: this.nextId++, name: 'Alice Brown', email: 'alice@example.com', role: 'Editor' },
      { id: this.nextId++, name: 'Charlie Wilson', email: 'charlie@example.com', role: 'Viewer' }
    ];
    
    this.users = initialUsers;
    this.updateSubjects();
  }

  private updateSubjects(): void {
    this.usersSubject.next([...this.users]);
    this.updateRoleCount();
  }

  private updateRoleCount(): void {
    const roleCount: RoleCount = {
      Admin: this.users.filter(u => u.role === 'Admin').length,
      Editor: this.users.filter(u => u.role === 'Editor').length,
      Viewer: this.users.filter(u => u.role === 'Viewer').length
    };
    this.roleCountSubject.next(roleCount);
  }

  addUser(user: Omit<User, 'id'>): void {
    const newUser: User = {
      ...user,
      id: this.nextId++
    };
    this.users.push(newUser);
    this.updateSubjects();
  }

  getUsers(): User[] {
    return [...this.users];
  }
}
