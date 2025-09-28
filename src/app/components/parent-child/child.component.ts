import { Component, Input, Output, EventEmitter, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Task {
  id: number;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
}

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="task-card" [class]="cardClasses()" (click)="selectTask()">
      <div class="task-header">
        <h4 [class]="titleClasses()">{{ task?.title }}</h4>
        <span class="priority-badge" [class]="priorityClasses()">
          {{ task?.priority?.toUpperCase() }}
        </span>
      </div>

      <div class="task-content">
        <p class="task-status">
          Status: 
          <span [class]="statusClasses()">
            {{ task?.completed ? 'Completed' : 'Pending' }}
          </span>
        </p>

        @if (showActions) {
          <div class="task-actions">
            <button 
              (click)="toggleComplete($event)"
              [class]="toggleButtonClasses()"
            >
              {{ task?.completed ? 'Mark Pending' : 'Mark Complete' }}
            </button>

            <button 
              (click)="editTask($event)"
              class="edit-btn"
              [disabled]="isEditing()"
            >
              {{ isEditing() ? 'Editing...' : 'Edit' }}
            </button>

            <button 
              (click)="deleteTask($event)"
              class="delete-btn"
              [disabled]="isEditing()"
            >
              Delete
            </button>
          </div>
        }

        @if (isEditing()) {
          <div class="edit-form" (click)="$event.stopPropagation()">
            <input 
              type="text" 
              [(ngModel)]="editTitle" 
              placeholder="Edit task title"
              (keyup.enter)="saveEdit()"
              (keyup.escape)="cancelEdit()"
            >
            <select [(ngModel)]="editPriority">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <div class="edit-actions">
              <button (click)="saveEdit()" class="save-btn">Save</button>
              <button (click)="cancelEdit()" class="cancel-btn">Cancel</button>
            </div>
          </div>
        }
      </div>

      <div class="interaction-feedback">
        @if (recentlyInteracted()) {
          <small class="feedback-text">{{ lastAction() }}</small>
        }
      </div>
    </div>
  `,
  styles: [`
    .task-card {
      border: 2px solid transparent;
      border-radius: 8px;
      padding: 16px;
      cursor: pointer;
      transition: all 0.3s ease;
      position: relative;
      background: white;
    }

    .task-card:hover {
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      transform: translateY(-2px);
    }

    .task-card.selected {
      border-color: #007bff;
      background: #f8f9ff;
    }

    .task-card.completed {
      background: #f8fff8;
      border-color: #28a745;
    }

    .task-card.pending {
      background: #fff8f0;
      border-color: #ffc107;
    }

    .task-card.high-priority {
      border-left: 4px solid #dc3545;
    }

    .task-card.medium-priority {
      border-left: 4px solid #ffc107;
    }

    .task-card.low-priority {
      border-left: 4px solid #28a745;
    }

    /* Dark theme */
    .task-card.dark-theme {
      background: #2d3748;
      color: #e2e8f0;
    }

    .task-card.dark-theme.selected {
      background: #4a5568;
      border-color: #63b3ed;
    }

    .task-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }

    .task-title {
      margin: 0;
      font-size: 1.1em;
      transition: color 0.3s ease;
    }

    .task-title.completed {
      text-decoration: line-through;
      color: #6c757d;
    }

    .priority-badge {
      padding: 4px 8px;
      border-radius: 12px;
      font-size: 0.75em;
      font-weight: bold;
    }

    .priority-high {
      background: #dc3545;
      color: white;
    }

    .priority-medium {
      background: #ffc107;
      color: #212529;
    }

    .priority-low {
      background: #28a745;
      color: white;
    }

    .task-content {
      margin-bottom: 12px;
    }

    .task-status {
      margin: 8px 0;
      font-weight: 500;
    }

    .status-completed {
      color: #28a745;
    }

    .status-pending {
      color: #ffc107;
    }

    .task-actions {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-top: 12px;
    }

    .task-actions button {
      padding: 6px 12px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.85em;
      transition: all 0.3s ease;
    }

    .toggle-complete {
      background: #28a745;
      color: white;
    }

    .toggle-pending {
      background: #ffc107;
      color: #212529;
    }

    .edit-btn {
      background: #17a2b8;
      color: white;
    }

    .delete-btn {
      background: #dc3545;
      color: white;
    }

    .task-actions button:hover:not(:disabled) {
      transform: scale(1.05);
    }

    .task-actions button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }

    .edit-form {
      background: #f8f9fa;
      padding: 12px;
      border-radius: 4px;
      margin-top: 12px;
      border: 1px solid #dee2e6;
    }

    .edit-form input, .edit-form select {
      width: 100%;
      padding: 8px;
      margin-bottom: 8px;
      border: 1px solid #ddd;
      border-radius: 4px;
    }

    .edit-actions {
      display: flex;
      gap: 8px;
    }

    .save-btn {
      background: #28a745;
      color: white;
      padding: 6px 12px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }

    .cancel-btn {
      background: #6c757d;
      color: white;
      padding: 6px 12px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }

    .interaction-feedback {
      margin-top: 8px;
      min-height: 20px;
    }

    .feedback-text {
      color: #28a745;
      font-style: italic;
      opacity: 0.8;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .feedback-text {
      animation: fadeIn 0.3s ease;
    }
  `]
})
export class ChildComponent {
  // Input properties
  @Input() task: Task | null = null;
  @Input() showActions: boolean = true;
  @Input() theme: 'light' | 'dark' = 'light';
  @Input() selected: boolean = false;

  // Output events
  @Output() taskUpdate = new EventEmitter<Task>();
  @Output() taskDelete = new EventEmitter<number>();
  @Output() taskSelect = new EventEmitter<Task>();

  // Internal state with signals
  private _isEditing = signal<boolean>(false);
  private _recentlyInteracted = signal<boolean>(false);
  private _lastAction = signal<string>('');

  // Public signals
  isEditing = this._isEditing.asReadonly();
  recentlyInteracted = this._recentlyInteracted.asReadonly();
  lastAction = this._lastAction.asReadonly();

  // Edit form properties
  editTitle = '';
  editPriority: Task['priority'] = 'medium';

  // Computed classes
  cardClasses = computed(() => {
    const classes = ['task-card'];
    
    if (this.task?.completed) classes.push('completed');
    else classes.push('pending');
    
    if (this.task?.priority) classes.push(`${this.task.priority}-priority`);
    if (this.theme === 'dark') classes.push('dark-theme');
    if (this.selected) classes.push('selected');
    
    return classes.join(' ');
  });

  titleClasses = computed(() => {
    const classes = ['task-title'];
    if (this.task?.completed) classes.push('completed');
    return classes.join(' ');
  });

  priorityClasses = computed(() => {
    return `priority-badge priority-${this.task?.priority || 'low'}`;
  });

  statusClasses = computed(() => {
    return this.task?.completed ? 'status-completed' : 'status-pending';
  });

  toggleButtonClasses = computed(() => {
    return this.task?.completed ? 'toggle-pending' : 'toggle-complete';
  });

  // Methods
  selectTask(): void {
    if (this.task && !this._isEditing()) {
      this.taskSelect.emit(this.task);
      this.showFeedback('Task selected');
    }
  }

  toggleComplete(event: Event): void {
    event.stopPropagation();
    if (!this.task) return;

    const updatedTask: Task = {
      ...this.task,
      completed: !this.task.completed
    };

    this.taskUpdate.emit(updatedTask);
    this.showFeedback(updatedTask.completed ? 'Task completed!' : 'Task marked as pending');
  }

  editTask(event: Event): void {
    event.stopPropagation();
    if (!this.task) return;

    this.editTitle = this.task.title;
    this.editPriority = this.task.priority;
    this._isEditing.set(true);
    this.showFeedback('Edit mode activated');
  }

  saveEdit(): void {
    if (!this.task || !this.editTitle.trim()) return;

    const updatedTask: Task = {
      ...this.task,
      title: this.editTitle.trim(),
      priority: this.editPriority
    };

    this.taskUpdate.emit(updatedTask);
    this._isEditing.set(false);
    this.showFeedback('Task updated successfully');
  }

  cancelEdit(): void {
    this._isEditing.set(false);
    this.showFeedback('Edit cancelled');
  }

  deleteTask(event: Event): void {
    event.stopPropagation();
    if (!this.task) return;

    if (confirm(`Are you sure you want to delete "${this.task.title}"?`)) {
      this.taskDelete.emit(this.task.id);
      this.showFeedback('Task deleted');
    }
  }

  private showFeedback(message: string): void {
    this._lastAction.set(message);
    this._recentlyInteracted.set(true);
    
    setTimeout(() => {
      this._recentlyInteracted.set(false);
    }, 3000);
  }
}