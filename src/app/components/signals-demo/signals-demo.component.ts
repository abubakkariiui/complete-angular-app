import { Component, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface CounterHistory {
  timestamp: Date;
  value: number;
  operation: string;
}

interface Todo {
  id: number;
  text: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
}

@Component({
  selector: 'app-signals-demo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="signals-container">
      <h2>Angular Signals Demo</h2>
      
      <!-- Basic Counter -->
      <section class="demo-section">
        <h3>Basic Signal Counter</h3>
        <div class="counter-demo">
          <div class="counter-display">
            <span class="counter-value">{{ counter() }}</span>
            <span class="counter-label">Current Count</span>
          </div>
          
          <div class="counter-controls">
            <button (click)="increment()" class="btn btn-primary">+1</button>
            <button (click)="decrement()" class="btn btn-secondary">-1</button>
            <button (click)="reset()" class="btn btn-warning">Reset</button>
            <button (click)="double()" class="btn btn-success">×2</button>
          </div>
          
          <div class="counter-info">
            <p><strong>Is Even:</strong> {{ isEven() ? 'Yes' : 'No' }}</p>
            <p><strong>Is Positive:</strong> {{ isPositive() ? 'Yes' : 'No' }}</p>
            <p><strong>Square:</strong> {{ square() }}</p>
          </div>
        </div>
      </section>

      <!-- Signal Effects -->
      <section class="demo-section">
        <h3>Signal Effects & History</h3>
        <div class="history-demo">
          <div class="history-stats">
            <div class="stat-card">
              <span class="stat-number">{{ history().length }}</span>
              <span class="stat-label">Total Operations</span>
            </div>
            <div class="stat-card">
              <span class="stat-number">{{ averageValue() }}</span>
              <span class="stat-label">Average Value</span>
            </div>
            <div class="stat-card">
              <span class="stat-number">{{ maxValue() }}</span>
              <span class="stat-label">Max Value</span>
            </div>
          </div>
          
          <div class="history-list">
            <h4>Operation History</h4>
            <div class="history-items">
              @for (item of recentHistory(); track item.timestamp) {
                <div class="history-item">
                  <span class="history-time">{{ item.timestamp | date:'HH:mm:ss' }}</span>
                  <span class="history-operation">{{ item.operation }}</span>
                  <span class="history-value">{{ item.value }}</span>
                </div>
              } @empty {
                <p class="no-history">No operations yet</p>
              }
            </div>
            <button (click)="clearHistory()" class="btn btn-outline">Clear History</button>
          </div>
        </div>
      </section>

      <!-- Todo List with Signals -->
      <section class="demo-section">
        <h3>Todo List with Signals</h3>
        <div class="todo-demo">
          <div class="todo-input">
            <input 
              type="text" 
              [(ngModel)]="newTodoText" 
              placeholder="Enter new todo"
              (keyup.enter)="addTodo()"
              class="todo-input-field"
            >
            <select [(ngModel)]="newTodoPriority" class="priority-select">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <button (click)="addTodo()" [disabled]="!newTodoText.trim()" class="btn btn-primary">
              Add Todo
            </button>
          </div>

          <div class="todo-stats">
            <div class="stat-item">
              <strong>Total:</strong> {{ totalTodos() }}
            </div>
            <div class="stat-item">
              <strong>Completed:</strong> {{ completedTodos() }}
            </div>
            <div class="stat-item">
              <strong>Pending:</strong> {{ pendingTodos() }}
            </div>
            <div class="stat-item">
              <strong>Progress:</strong> {{ completionPercentage() }}%
            </div>
          </div>

          <div class="todo-filters">
            <button 
              [class.active]="todoFilter() === 'all'"
              (click)="setTodoFilter('all')"
              class="filter-btn"
            >
              All ({{ totalTodos() }})
            </button>
            <button 
              [class.active]="todoFilter() === 'pending'"
              (click)="setTodoFilter('pending')"
              class="filter-btn"
            >
              Pending ({{ pendingTodos() }})
            </button>
            <button 
              [class.active]="todoFilter() === 'completed'"
              (click)="setTodoFilter('completed')"
              class="filter-btn"
            >
              Completed ({{ completedTodos() }})
            </button>
          </div>

          <div class="todo-list">
            @for (todo of filteredTodos(); track todo.id) {
              <div class="todo-item" [class]="todo.completed ? 'completed' : 'pending'">
                <input 
                  type="checkbox" 
                  [checked]="todo.completed"
                  (change)="toggleTodo(todo.id)"
                  class="todo-checkbox"
                >
                <span class="todo-text" [class]="todo.completed ? 'crossed-out' : ''">
                  {{ todo.text }}
                </span>
                <span class="todo-priority priority-{{ todo.priority }}">
                  {{ todo.priority }}
                </span>
                <button (click)="deleteTodo(todo.id)" class="delete-btn">×</button>
              </div>
            } @empty {
              <div class="empty-state">
                @if (todoFilter() === 'all') {
                  <p>No todos yet. Add your first todo above!</p>
                } @else {
                  <p>No {{ todoFilter() }} todos.</p>
                }
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Signal Composition -->
      <section class="demo-section">
        <h3>Complex Signal Composition</h3>
        <div class="composition-demo">
          <div class="input-group">
            <label>Base Number:</label>
            <input 
              type="number" 
              [(ngModel)]="baseNumberInput"
              (input)="updateBaseNumber($event)"
              class="number-input"
            >
          </div>

          <div class="calculations">
            <div class="calc-grid">
              <div class="calc-item">
                <span class="calc-label">Original:</span>
                <span class="calc-value">{{ baseNumber() }}</span>
              </div>
              <div class="calc-item">
                <span class="calc-label">Doubled:</span>
                <span class="calc-value">{{ doubledNumber() }}</span>
              </div>
              <div class="calc-item">
                <span class="calc-label">Squared:</span>
                <span class="calc-value">{{ squaredNumber() }}</span>
              </div>
              <div class="calc-item">
                <span class="calc-label">Factorial:</span>
                <span class="calc-value">{{ factorial() }}</span>
              </div>
              <div class="calc-item">
                <span class="calc-label">Is Prime:</span>
                <span class="calc-value">{{ isPrime() ? 'Yes' : 'No' }}</span>
              </div>
              <div class="calc-item">
                <span class="calc-label">Sum with Counter:</span>
                <span class="calc-value">{{ sumWithCounter() }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Effect Demonstrations -->
      <section class="demo-section">
        <h3>Signal Effects</h3>
        <div class="effects-demo">
          <div class="effect-logs">
            <h4>Effect Console Log</h4>
            <div class="log-container">
              @for (log of effectLogs(); track $index) {
                <div class="log-entry">{{ log }}</div>
              }
            </div>
            <button (click)="clearEffectLogs()" class="btn btn-outline">Clear Logs</button>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .signals-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }

    .demo-section {
      margin-bottom: 40px;
      padding: 25px;
      background: #f8f9fa;
      border-radius: 8px;
      border: 1px solid #dee2e6;
    }

    .demo-section h3 {
      margin-top: 0;
      color: #495057;
      border-bottom: 2px solid #007bff;
      padding-bottom: 10px;
    }

    /* Counter Demo */
    .counter-demo {
      display: grid;
      grid-template-columns: auto 1fr auto;
      gap: 30px;
      align-items: center;
    }

    .counter-display {
      text-align: center;
      padding: 30px;
      background: white;
      border-radius: 12px;
      border: 3px solid #007bff;
    }

    .counter-value {
      display: block;
      font-size: 4rem;
      font-weight: 700;
      color: #007bff;
      line-height: 1;
    }

    .counter-label {
      display: block;
      font-size: 0.9rem;
      color: #6c757d;
      margin-top: 8px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .counter-controls {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .counter-info {
      background: white;
      padding: 20px;
      border-radius: 8px;
      border: 1px solid #dee2e6;
    }

    .counter-info p {
      margin: 8px 0;
      font-size: 0.95rem;
    }

    /* History Demo */
    .history-demo {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 30px;
    }

    .history-stats {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .stat-card {
      background: white;
      padding: 20px;
      border-radius: 8px;
      text-align: center;
      border: 1px solid #dee2e6;
    }

    .stat-number {
      display: block;
      font-size: 2rem;
      font-weight: 700;
      color: #28a745;
    }

    .stat-label {
      display: block;
      font-size: 0.85rem;
      color: #6c757d;
      margin-top: 5px;
    }

    .history-list {
      background: white;
      padding: 20px;
      border-radius: 8px;
      border: 1px solid #dee2e6;
    }

    .history-list h4 {
      margin-top: 0;
      margin-bottom: 15px;
      color: #495057;
    }

    .history-items {
      max-height: 300px;
      overflow-y: auto;
      margin-bottom: 15px;
    }

    .history-item {
      display: grid;
      grid-template-columns: 80px 1fr auto;
      gap: 10px;
      padding: 8px 0;
      border-bottom: 1px solid #f1f1f1;
      font-size: 0.9rem;
    }

    .history-time {
      color: #6c757d;
      font-family: monospace;
    }

    .history-operation {
      color: #495057;
    }

    .history-value {
      font-weight: 600;
      color: #007bff;
    }

    .no-history {
      text-align: center;
      color: #6c757d;
      font-style: italic;
      margin: 20px 0;
    }

    /* Todo Demo */
    .todo-input {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }

    .todo-input-field {
      flex: 1;
      min-width: 200px;
      padding: 10px 12px;
      border: 2px solid #dee2e6;
      border-radius: 6px;
      font-size: 14px;
    }

    .priority-select {
      padding: 10px 12px;
      border: 2px solid #dee2e6;
      border-radius: 6px;
      font-size: 14px;
    }

    .todo-stats {
      display: flex;
      gap: 20px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }

    .stat-item {
      padding: 10px 15px;
      background: white;
      border-radius: 6px;
      border: 1px solid #dee2e6;
      font-size: 0.9rem;
    }

    .todo-filters {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }

    .filter-btn {
      padding: 8px 16px;
      border: 2px solid #dee2e6;
      background: white;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.3s ease;
      font-size: 0.9rem;
    }

    .filter-btn:hover {
      background: #f8f9fa;
      border-color: #007bff;
    }

    .filter-btn.active {
      background: #007bff;
      color: white;
      border-color: #007bff;
    }

    .todo-list {
      background: white;
      border-radius: 8px;
      border: 1px solid #dee2e6;
      max-height: 400px;
      overflow-y: auto;
    }

    .todo-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      border-bottom: 1px solid #f1f1f1;
    }

    .todo-item:last-child {
      border-bottom: none;
    }

    .todo-item.completed {
      background: #f8f9fa;
      opacity: 0.7;
    }

    .todo-checkbox {
      width: 18px;
      height: 18px;
    }

    .todo-text {
      flex: 1;
      font-size: 0.95rem;
    }

    .todo-text.crossed-out {
      text-decoration: line-through;
      color: #6c757d;
    }

    .todo-priority {
      padding: 2px 8px;
      border-radius: 12px;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
    }

    .priority-low {
      background: #d4edda;
      color: #155724;
    }

    .priority-medium {
      background: #fff3cd;
      color: #856404;
    }

    .priority-high {
      background: #f8d7da;
      color: #721c24;
    }

    .delete-btn {
      width: 24px;
      height: 24px;
      border: none;
      background: #dc3545;
      color: white;
      border-radius: 50%;
      cursor: pointer;
      font-size: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .delete-btn:hover {
      background: #c82333;
    }

    .empty-state {
      text-align: center;
      padding: 40px 20px;
      color: #6c757d;
      font-style: italic;
    }

    /* Composition Demo */
    .input-group {
      margin-bottom: 25px;
    }

    .input-group label {
      display: block;
      margin-bottom: 5px;
      font-weight: 500;
      color: #495057;
    }

    .number-input {
      width: 200px;
      padding: 10px 12px;
      border: 2px solid #dee2e6;
      border-radius: 6px;
      font-size: 16px;
    }

    .calc-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
    }

    .calc-item {
      background: white;
      padding: 20px;
      border-radius: 8px;
      border: 1px solid #dee2e6;
      text-align: center;
    }

    .calc-label {
      display: block;
      font-size: 0.9rem;
      color: #6c757d;
      margin-bottom: 8px;
    }

    .calc-value {
      display: block;
      font-size: 1.5rem;
      font-weight: 600;
      color: #007bff;
    }

    /* Effects Demo */
    .log-container {
      background: #2d3748;
      color: #e2e8f0;
      padding: 15px;
      border-radius: 6px;
      font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
      font-size: 0.85rem;
      max-height: 200px;
      overflow-y: auto;
      margin-bottom: 15px;
    }

    .log-entry {
      margin-bottom: 5px;
      padding: 2px 0;
    }

    /* Buttons */
    .btn {
      padding: 10px 20px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      transition: all 0.3s ease;
      text-decoration: none;
      display: inline-block;
      text-align: center;
    }

    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .btn-primary {
      background: #007bff;
      color: white;
    }

    .btn-primary:hover:not(:disabled) {
      background: #0056b3;
    }

    .btn-secondary {
      background: #6c757d;
      color: white;
    }

    .btn-secondary:hover:not(:disabled) {
      background: #545b62;
    }

    .btn-success {
      background: #28a745;
      color: white;
    }

    .btn-success:hover:not(:disabled) {
      background: #1e7e34;
    }

    .btn-warning {
      background: #ffc107;
      color: #212529;
    }

    .btn-warning:hover:not(:disabled) {
      background: #e0a800;
    }

    .btn-outline {
      background: transparent;
      color: #007bff;
      border: 2px solid #007bff;
    }

    .btn-outline:hover {
      background: #007bff;
      color: white;
    }

    /* Dark Theme */
    :global(.dark-theme) .demo-section {
      background: #2d2d2d;
      border-color: #404040;
    }

    :global(.dark-theme) .demo-section h3 {
      color: #e0e0e0;
    }

    :global(.dark-theme) .counter-display,
    :global(.dark-theme) .counter-info,
    :global(.dark-theme) .stat-card,
    :global(.dark-theme) .history-list,
    :global(.dark-theme) .stat-item,
    :global(.dark-theme) .todo-list,
    :global(.dark-theme) .calc-item {
      background: #3d3d3d;
      border-color: #404040;
      color: #e0e0e0;
    }

    :global(.dark-theme) .filter-btn {
      background: #3d3d3d;
      border-color: #404040;
      color: #e0e0e0;
    }

    :global(.dark-theme) .todo-item.completed {
      background: #2d2d2d;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .counter-demo {
        grid-template-columns: 1fr;
        text-align: center;
      }

      .history-demo {
        grid-template-columns: 1fr;
      }

      .todo-input {
        flex-direction: column;
      }

      .todo-input-field {
        min-width: auto;
      }

      .todo-stats,
      .todo-filters {
        flex-direction: column;
        align-items: stretch;
      }

      .calc-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class SignalsDemoComponent {
  // Basic counter signals
  counter = signal(0);
  
  // Computed signals
  isEven = computed(() => this.counter() % 2 === 0);
  isPositive = computed(() => this.counter() > 0);
  square = computed(() => this.counter() ** 2);

  // History tracking
  private _history = signal<CounterHistory[]>([]);
  history = this._history.asReadonly();
  
  // Computed history signals
  recentHistory = computed(() => this._history().slice(-10).reverse());
  averageValue = computed(() => {
    const values = this._history().map(h => h.value);
    return values.length > 0 ? Math.round(values.reduce((sum, val) => sum + val, 0) / values.length) : 0;
  });
  maxValue = computed(() => {
    const values = this._history().map(h => h.value);
    return values.length > 0 ? Math.max(...values) : 0;
  });

  // Todo signals
  private _todos = signal<Todo[]>([]);
  private _todoFilter = signal<'all' | 'pending' | 'completed'>('all');
  
  todos = this._todos.asReadonly();
  todoFilter = this._todoFilter.asReadonly();
  
  // Todo computed signals
  totalTodos = computed(() => this._todos().length);
  completedTodos = computed(() => this._todos().filter(todo => todo.completed).length);
  pendingTodos = computed(() => this._todos().filter(todo => !todo.completed).length);
  completionPercentage = computed(() => {
    const total = this.totalTodos();
    return total > 0 ? Math.round((this.completedTodos() / total) * 100) : 0;
  });
  
  filteredTodos = computed(() => {
    const filter = this._todoFilter();
    const todos = this._todos();
    
    switch (filter) {
      case 'completed':
        return todos.filter(todo => todo.completed);
      case 'pending':
        return todos.filter(todo => !todo.completed);
      default:
        return todos;
    }
  });

  // Complex computation signals
  baseNumber = signal(5);
  doubledNumber = computed(() => this.baseNumber() * 2);
  squaredNumber = computed(() => this.baseNumber() ** 2);
  factorial = computed(() => {
    const n = Math.abs(this.baseNumber());
    if (n > 10) return 'Too large';
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  });
  isPrime = computed(() => {
    const n = Math.abs(this.baseNumber());
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) return false;
    }
    return true;
  });
  sumWithCounter = computed(() => this.baseNumber() + this.counter());

  // Effect logging
  private _effectLogs = signal<string[]>([]);
  effectLogs = this._effectLogs.asReadonly();

  // Form properties
  newTodoText = '';
  newTodoPriority: Todo['priority'] = 'medium';
  baseNumberInput = 5;

  constructor() {
    // Effect to track counter changes
    effect(() => {
      const currentValue = this.counter();
      this.addEffectLog(`Counter changed to: ${currentValue}`);
    });

    // Effect to track todo completion
    effect(() => {
      const completed = this.completedTodos();
      const total = this.totalTodos();
      if (total > 0) {
        this.addEffectLog(`Todo completion: ${completed}/${total} (${this.completionPercentage()}%)`);
      }
    });

    // Effect to track base number changes
    effect(() => {
      const base = this.baseNumber();
      this.addEffectLog(`Base number changed to: ${base} (factorial: ${this.factorial()})`);
    });
  }

  // Counter methods
  increment(): void {
    this.counter.update(value => value + 1);
    this.addToHistory('Increment', this.counter());
  }

  decrement(): void {
    this.counter.update(value => value - 1);
    this.addToHistory('Decrement', this.counter());
  }

  reset(): void {
    this.counter.set(0);
    this.addToHistory('Reset', this.counter());
  }

  double(): void {
    this.counter.update(value => value * 2);
    this.addToHistory('Double', this.counter());
  }

  // History methods
  private addToHistory(operation: string, value: number): void {
    this._history.update(history => [
      ...history,
      { timestamp: new Date(), operation, value }
    ]);
  }

  clearHistory(): void {
    this._history.set([]);
    this.addEffectLog('History cleared');
  }

  // Todo methods
  addTodo(): void {
    if (!this.newTodoText.trim()) return;

    const newTodo: Todo = {
      id: Date.now(),
      text: this.newTodoText.trim(),
      completed: false,
      priority: this.newTodoPriority
    };

    this._todos.update(todos => [...todos, newTodo]);
    this.newTodoText = '';
    this.addEffectLog(`Added todo: "${newTodo.text}"`);
  }

  toggleTodo(id: number): void {
    this._todos.update(todos =>
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  deleteTodo(id: number): void {
    const todoToDelete = this._todos().find(t => t.id === id);
    this._todos.update(todos => todos.filter(todo => todo.id !== id));
    
    if (todoToDelete) {
      this.addEffectLog(`Deleted todo: "${todoToDelete.text}"`);
    }
  }

  setTodoFilter(filter: 'all' | 'pending' | 'completed'): void {
    this._todoFilter.set(filter);
    this.addEffectLog(`Filter changed to: ${filter}`);
  }

  // Base number methods
  updateBaseNumber(event: any): void {
    const value = parseInt(event.target.value) || 0;
    this.baseNumber.set(value);
  }

  // Effect logging methods
  private addEffectLog(message: string): void {
    const timestamp = new Date().toLocaleTimeString();
    this._effectLogs.update(logs => [
      ...logs.slice(-19), // Keep only last 20 logs
      `[${timestamp}] ${message}`
    ]);
  }

  clearEffectLogs(): void {
    this._effectLogs.set([]);
  }
}