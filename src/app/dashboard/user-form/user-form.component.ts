import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <form [formGroup]="userForm" (ngSubmit)="onSubmit()">
      <div class="form-group">
        <label>Full Name *</label>
        <input 
          type="text" 
          formControlName="name" 
          placeholder="Enter full name"
          [class.error]="userForm.get('name')?.invalid && userForm.get('name')?.touched"
        />
        <small *ngIf="userForm.get('name')?.invalid && userForm.get('name')?.touched">
          Name is required
        </small>
      </div>

      <div class="form-group">
        <label>Email Address *</label>
        <input 
          type="email" 
          formControlName="email" 
          placeholder="Enter email address"
          [class.error]="userForm.get('email')?.invalid && userForm.get('email')?.touched"
        />
        <small *ngIf="userForm.get('email')?.invalid && userForm.get('email')?.touched">
          Valid email is required
        </small>
      </div>

      <div class="form-group">
        <label>Role *</label>
        <select formControlName="role">
          <option value="">Select a role</option>
          <option value="Admin">Admin</option>
          <option value="Editor">Editor</option>
          <option value="Viewer">Viewer</option>
        </select>
      </div>

      <div class="form-actions">
        <button type="button" (click)="close.emit()" class="btn-cancel">Cancel</button>
        <button type="submit" [disabled]="userForm.invalid" class="btn-submit">Add User</button>
      </div>
    </form>
  `,
  styles: [`
    .form-group { 
      margin-bottom: 20px; 
    }
    
    label { 
      display: block; 
      margin-bottom: 8px; 
      font-weight: 600; 
      color: #383838; 
      font-size: 14px;
    }
    
    input, select { 
      width: 100%; 
      padding: 12px; 
      border: 1px solid #ddd; 
      border-radius: 6px; 
      height: 48px;
      font-size: 14px;
      transition: all 0.3s ease;
    }
    
    input:focus, select:focus {
      outline: none;
      border-color: #1c4980;
      box-shadow: 0 0 0 3px rgba(28, 73, 128, 0.1);
    }
    
    input.error, select.error {
      border-color: #dc3545;
    }
    
    small { 
      color: #dc3545; 
      font-size: 12px; 
      display: block; 
      margin-top: 5px; 
    }
    
    .form-actions { 
      display: flex; 
      gap: 10px; 
      justify-content: flex-end; 
      margin-top: 20px; 
    }
    
    .btn-cancel, .btn-submit { 
      padding: 12px 24px; 
      border: none; 
      border-radius: 6px; 
      cursor: pointer; 
      font-weight: 600; 
      height: 48px;
      transition: all 0.3s ease;
    }
    
    .btn-cancel { 
      background: #f0f0f0; 
      color: #383838;
    }
    
    .btn-cancel:hover {
      background: #e0e0e0;
    }
    
    .btn-submit { 
      background: #1c4980; 
      color: white;
    }
    
    .btn-submit:hover:not(:disabled) {
      background: #2a5fa8;
      transform: translateY(-2px);
    }
    
    .btn-submit:disabled { 
      opacity: 0.6; 
      cursor: not-allowed; 
    }
  `]
})
export class UserFormComponent {
  @Output() userAdded = new EventEmitter<any>();
  @Output() close = new EventEmitter<void>();
  
  userForm: FormGroup;
  
  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      role: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.userForm.valid) {
      this.userAdded.emit(this.userForm.value);
      this.userForm.reset();
    }
  }
}
