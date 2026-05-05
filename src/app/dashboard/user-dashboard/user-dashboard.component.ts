import { Component, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { UserService } from '../../core/services/user.service';
import { User, RoleCount } from '../../core/models/user.model';
import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner/loading-spinner.component';
import { UserFormComponent } from '../user-form/user-form.component';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, LoadingSpinnerComponent, UserFormComponent],
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css']
})
export class UserDashboardComponent implements OnInit, OnDestroy {
  @ViewChild('chartCanvas') chartCanvas!: ElementRef<HTMLCanvasElement>;
  
  users: User[] = [];
  roleCount: RoleCount = { Admin: 0, Editor: 0, Viewer: 0 };
  private chart: Chart | null = null;
  private subscriptions: Subscription = new Subscription();
  
  currentPage = 1;
  pageSize = 5;
  searchTerm = '';
  isLoadingChart = true;
  showModal = false;
  
  constructor(private userService: UserService) {}

  ngOnInit() {
    this.subscriptions.add(
      this.userService.users$.subscribe(users => {
        this.users = users;
      })
    );
    
    this.subscriptions.add(
      this.userService.roleCount$.subscribe(roleCount => {
        this.roleCount = roleCount;
        this.updateChart();
      })
    );
    
    setTimeout(() => {
      this.initChart();
      this.isLoadingChart = false;
    }, 500);
  }

  private initChart(): void {
    if (this.chart) {
      this.chart.destroy();
    }
    
    this.chart = new Chart(this.chartCanvas.nativeElement, {
      type: 'pie',
      data: {
        labels: ['Admin', 'Editor', 'Viewer'],
        datasets: [{
          data: [this.roleCount.Admin, this.roleCount.Editor, this.roleCount.Viewer],
          backgroundColor: ['#1c4980', '#4a90e2', '#7ab3c8'],
          borderColor: '#ffffff',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { font: { size: 12 } }
          }
        }
      }
    });
  }

  private updateChart(): void {
    if (this.chart) {
      this.chart.data.datasets[0].data = [this.roleCount.Admin, this.roleCount.Editor, this.roleCount.Viewer];
      this.chart.update();
    }
  }

  openAddUserModal(): void {
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  addUser(user: Omit<User, 'id'>): void {
    this.userService.addUser(user);
    this.closeModal();
  }

  get filteredUsers(): User[] {
    if (!this.searchTerm) return this.users;
    return this.users.filter(user => 
      user.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  get paginatedUsers(): User[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredUsers.slice(start, start + this.pageSize);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredUsers.length / this.pageSize);
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  onSearch(event: Event): void {
    this.searchTerm = (event.target as HTMLInputElement).value;
    this.currentPage = 1;
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
    if (this.chart) this.chart.destroy();
  }
}
