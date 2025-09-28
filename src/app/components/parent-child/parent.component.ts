import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChildComponent } from './child.component';

export interface Task {
  id: number;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
}

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [CommonModule, FormsModule, ChildComponent],
  template: `
    <div class="parent-container">
      <h2>Parent-Child Communication Demo</h2>
      
      <div class="task-input">
        <input 
          type="text" 
          [(ngModel)]="newTaskTitle" 
          placeholder="Enter new task"
          (keyup.enter)="addTask()"
        >
        <select [(ngModel)]="newTaskPriority">
          <option value="low">Low Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="high">High Priority</option>
        </select>
        <button (click)="addTask()" [disabled]="!newTaskTitle.trim()">
          Add Task
        </button>
      </div>

      <div class="stats">
        <p>Total Tasks: {{ totalTasks() }}</p>
        <p>Completed: {{ completedTasks() }}</p>
        <p>Pending: {{ pendingTasks() }}</p>
      </div>

      <div class="filter-controls">
        <label>
          <input 
            type="radio" 
            name="filter" 
            value="all" 
            [(ngModel)]="filterType"
          > All
        </label>
        <label>
          <input 
            type="radio" 
            name="filter" 
            value="completed" 
            [(ngModel)]="filterType"
          > Completed
        </label>
        <label>
          <input 
            type="radio" 
            name="filter" 
            value="pending" 
            [(ngModel)]="filterType"
          > Pending
        </label>
      </div>

      <div class="tasks-container">
        @for (task of filteredTasks(); track task.id) {
          <app-child
            [task]="task"
            [showActions]="true"
            [theme]="currentTheme"
            (taskUpdate)="onTaskUpdate($event)"
            (taskDelete)="onTaskDelete($event)"
            (taskSelect)="onTaskSelect($event)"
          />
        }
      </div>

      @if (selectedTask()) {
        <div class="selected-task-info">
          <h3>Selected Task Details</h3>
          <p><strong>Title:</strong> {{ selectedTask()?.title }}</p>
          <p><strong>Status:</strong> {{ selectedTask()?.completed ? 'Completed' : 'Pending' }}</p>
          <p><strong>Priority:</strong> {{ selectedTask()?.priority }}</p>
        </div>
      }
    </div>
  `,
  styles: [`
    .parent-container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }

    .task-input {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }

    .task-input input, .task-input select {
      padding: 8px;
      border: 1px solid #ddd;
      border-radius: 4px;
      flex: 1;
      min-width: 200px;
    }

    .task-input button {
      padding: 8px 16px;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }

    .task-input button:disabled {
      background: #ccc;
      cursor: not-allowed;
    }

    .stats {
      background: #f8f9fa;
      padding: 15px;
      border-radius: 8px;
      margin-bottom: 20px;
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
    }

    .stats p {
      margin: 0;
      font-weight: bold;
    }

    .filter-controls {
      display: flex;
      gap: 15px;
      margin-bottom: 20px;
    }

    .filter-controls label {
      display: flex;
      align-items: center;
      gap: 5px;
      cursor: pointer;
    }

    .tasks-container {
      display: grid;
      gap: 15px;
      margin-bottom: 20px;
    }

    .selected-task-info {
      background: #e3f2fd;
      padding: 15px;
      border-radius: 8px;
      margin-bottom: 20px;
    }

    .theme-controls {
      text-align: center;
    }

    .theme-controls button {
      padding: 10px 20px;
      background: #28a745;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
  `]
})
export class ParentComponent {
  // Signals for reactive state management
  private _tasks = signal<Task[]>([
    { id: 1, title: 'Learn Angular Signals', completed: true, priority: 'high' },
    { id: 2, title: 'Implement RxJS Operators', completed: false, priority: 'medium' },
    { id: 3, title: 'Create Standalone Components', completed: false, priority: 'low' }
  ]);

  private _selectedTask = signal<Task | null>(null);
  private _filterType = signal<'all' | 'completed' | 'pending'>('all');

  // Public readonly signals
  tasks = this._tasks.asReadonly();
  selectedTask = this._selectedTask.asReadonly();

  // Computed signals
  totalTasks = computed(() => this._tasks().length);
  completedTasks = computed(() => this._tasks().filter(task => task.completed).length);
  pendingTasks = computed(() => this._tasks().filter(task => !task.completed).length);
  
  filteredTasks = computed(() => {
    const allTasks = this._tasks();
    const filter = this._filterType();
    
    switch (filter) {
      case 'completed':
        return allTasks.filter(task => task.completed);
      case 'pending':
        return allTasks.filter(task => !task.completed);
      default:
        return allTasks;
    }
  });

  // Template properties
  newTaskTitle = '';
  newTaskPriority: Task['priority'] = 'medium';
  currentTheme: 'light' | 'dark' = 'light';

  // Filter type getter/setter for two-way binding
  get filterType() {
    return this._filterType();
  }

  set filterType(value: 'all' | 'completed' | 'pending') {
    this._filterType.set(value);
  }

  // Methods
  addTask(): void {
    if (!this.newTaskTitle.trim()) return;

    const newTask: Task = {
      id: Math.max(...this._tasks().map(t => t.id), 0) + 1,
      title: this.newTaskTitle.trim(),
      completed: false,
      priority: this.newTaskPriority
    };

    this._tasks.update(tasks => [...tasks, newTask]);
    this.newTaskTitle = '';
  }

  onTaskUpdate(updatedTask: Task): void {
    this._tasks.update(tasks =>
      tasks.map(task => task.id === updatedTask.id ? updatedTask : task)
    );
  }

  onTaskDelete(taskId: number): void {
    this._tasks.update(tasks => tasks.filter(task => task.id !== taskId));
    
    // Clear selection if deleted task was selected
    if (this._selectedTask()?.id === taskId) {
      this._selectedTask.set(null);
    }
  }

  onTaskSelect(task: Task): void {
    this._selectedTask.set(
      this._selectedTask()?.id === task.id ? null : task
    );
  }

  toggleTheme(): void {
    this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
  }
}