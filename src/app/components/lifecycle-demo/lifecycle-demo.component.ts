import { Component, OnInit, OnDestroy, AfterViewInit, OnChanges, SimpleChanges, Output, EventEmitter, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lifecycle-child',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="child-component">
      <div class="child-header">
        <h4>Component #{{ componentId }}</h4>
        <button (click)="destroy()" class="destroy-btn">×</button>
      </div>
      
      <div class="child-content">
        <p>{{ inputData }}</p>
        
        <div class="input-group">
          <label>Update Data:</label>
          <input 
            type="text" 
            [(ngModel)]="localData"
            (ngModelChange)="onDataChange()"
            placeholder="Type to trigger OnChanges"
          >
        </div>
        
        <div class="status">
          <p>Render Count: {{ renderCount }}</p>
          <p>Last Change: {{ lastChangeTime || 'None' }}</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .child-component {
      background: white;
      border: 2px solid #007bff;
      border-radius: 8px;
      padding: 15px;
      animation: slideIn 0.3s ease;
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .child-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
      padding-bottom: 10px;
      border-bottom: 1px solid #dee2e6;
    }

    .child-header h4 {
      margin: 0;
      color: #007bff;
    }

    .destroy-btn {
      width: 24px;
      height: 24px;
      border: none;
      background: #dc3545;
      color: white;
      border-radius: 50%;
      cursor: pointer;
      font-size: 16px;
    }

    .destroy-btn:hover {
      background: #c82333;
    }

    .input-group {
      margin: 10px 0;
    }

    .input-group label {
      display: block;
      margin-bottom: 5px;
      font-weight: 500;
    }

    .input-group input {
      width: 100%;
      padding: 8px 10px;
      border: 1px solid #dee2e6;
      border-radius: 4px;
      box-sizing: border-box;
    }

    .status {
      background: #f8f9fa;
      padding: 10px;
      border-radius: 4px;
      margin-top: 10px;
    }

    .status p {
      margin: 5px 0;
      font-size: 0.9rem;
      color: #6c757d;
    }
  `]
})
export class LifecycleChildComponent implements OnInit, OnDestroy, AfterViewInit, OnChanges {
  @Input() componentId!: number;
  @Input() inputData!: string;
  
  localData = '';
  renderCount = 0;
  lastChangeTime: string | null = null;

  @Output() destroyed = new EventEmitter<number>();
  @Output() logEvent = new EventEmitter<{hook: string, description: string, type: 'init' | 'change' | 'destroy' | 'view'}>();

  ngOnInit(): void {
    this.renderCount++;
    this.localData = this.inputData;
    this.emitLog('ngOnInit', `Child component ${this.componentId} initialized`, 'init');
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.renderCount++;
    this.lastChangeTime = new Date().toLocaleTimeString();
    
    for (const propName in changes) {
      const change = changes[propName];
      this.emitLog(
        'ngOnChanges', 
        `${propName} changed from "${change.previousValue}" to "${change.currentValue}"`,
        'change'
      );
    }
  }

  ngAfterViewInit(): void {
    this.emitLog('ngAfterViewInit', `Child component ${this.componentId} view initialized`, 'view');
  }

  ngOnDestroy(): void {
    this.emitLog('ngOnDestroy', `Child component ${this.componentId} destroyed`, 'destroy');
  }

  onDataChange(): void {
    this.lastChangeTime = new Date().toLocaleTimeString();
    this.emitLog('Data Change', `Local data updated to: "${this.localData}"`, 'change');
  }

  destroy(): void {
    this.destroyed.emit(this.componentId);
  }

  private emitLog(hook: string, description: string, type: 'init' | 'change' | 'destroy' | 'view'): void {
    this.logEvent.emit({ hook, description, type });
  }
}

@Component({
  selector: 'app-lifecycle-demo',
  standalone: true,
  imports: [CommonModule, FormsModule, LifecycleChildComponent],
  template: `
    <div class="lifecycle-container">
      <h2>Angular Lifecycle Hooks Demo</h2>
      
      <div class="demo-section">
        <h3>Lifecycle Events Log</h3>
        <div class="lifecycle-log">
          @for (entry of lifecycleLog(); track $index) {
            <div class="log-entry" [class]="entry.type">
              <span class="timestamp">{{ entry.timestamp | date:'HH:mm:ss.SSS' }}</span>
              <span class="hook-name">{{ entry.hook }}</span>
              <span class="description">{{ entry.description }}</span>
            </div>
          }
        </div>
        <button (click)="clearLog()" class="btn btn-outline">Clear Log</button>
      </div>

      <div class="demo-section">
        <h3>Dynamic Component Creation</h3>
        <div class="component-controls">
          <button (click)="createComponent()" class="btn btn-primary">Create Component</button>
          <button (click)="destroyAllComponents()" class="btn btn-danger">Destroy All</button>
        </div>
        
        <div class="dynamic-components">
          @for (component of dynamicComponents(); track component.id) {
            <app-lifecycle-child
              [componentId]="component.id"
              [inputData]="component.data"
              (destroyed)="onChildDestroyed($event)"
              (logEvent)="addToLog($event.hook, $event.description, $event.type)"
            />
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .lifecycle-container {
      max-width: 1000px;
      margin: 0 auto;
      padding: 20px;
    }

    .demo-section {
      margin-bottom: 30px;
      padding: 20px;
      background: #f8f9fa;
      border-radius: 8px;
      border: 1px solid #dee2e6;
    }

    .demo-section h3 {
      margin-top: 0;
      color: #495057;
    }

    .lifecycle-log {
      background: #2d3748;
      color: #e2e8f0;
      padding: 15px;
      border-radius: 6px;
      font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
      font-size: 0.85rem;
      max-height: 400px;
      overflow-y: auto;
      margin-bottom: 15px;
    }

    .log-entry {
      display: grid;
      grid-template-columns: 80px 150px 1fr;
      gap: 10px;
      padding: 5px 0;
      border-bottom: 1px solid #4a5568;
    }

    .log-entry:last-child {
      border-bottom: none;
    }

    .log-entry.init {
      color: #68d391;
    }

    .log-entry.change {
      color: #fbb6ce;
    }

    .log-entry.destroy {
      color: #fc8181;
    }

    .log-entry.view {
      color: #90cdf4;
    }

    .timestamp {
      color: #a0aec0;
    }

    .hook-name {
      font-weight: 600;
    }

    .component-controls {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
    }

    .dynamic-components {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 15px;
    }

    .btn {
      padding: 10px 20px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      transition: all 0.3s ease;
    }

    .btn-primary {
      background: #007bff;
      color: white;
    }

    .btn-primary:hover {
      background: #0056b3;
    }

    .btn-danger {
      background: #dc3545;
      color: white;
    }

    .btn-danger:hover {
      background: #c82333;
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
  `]
})
export class LifecycleDemoComponent implements OnInit, OnDestroy {
  private _lifecycleLog = signal<Array<{
    timestamp: Date;
    hook: string;
    description: string;
    type: 'init' | 'change' | 'destroy' | 'view';
  }>>([]);

  private _dynamicComponents = signal<Array<{
    id: number;
    data: string;
  }>>([]);

  lifecycleLog = this._lifecycleLog.asReadonly();
  dynamicComponents = this._dynamicComponents.asReadonly();

  private componentCounter = 0;

  ngOnInit(): void {
    this.addToLog('ngOnInit', 'LifecycleDemoComponent initialized', 'init');
  }

  ngOnDestroy(): void {
    this.addToLog('ngOnDestroy', 'LifecycleDemoComponent destroyed', 'destroy');
  }

  addToLog(hook: string, description: string, type: 'init' | 'change' | 'destroy' | 'view'): void {
    this._lifecycleLog.update(log => [
      ...log,
      { timestamp: new Date(), hook, description, type }
    ]);
  }

  clearLog(): void {
    this._lifecycleLog.set([]);
  }

  createComponent(): void {
    this.componentCounter++;
    const newComponent = {
      id: this.componentCounter,
      data: `Component ${this.componentCounter} - Created at ${new Date().toLocaleTimeString()}`
    };

    this._dynamicComponents.update(components => [...components, newComponent]);
    this.addToLog('Create', `Dynamic component ${newComponent.id} created`, 'init');
  }

  destroyAllComponents(): void {
    const count = this._dynamicComponents().length;
    this._dynamicComponents.set([]);
    this.addToLog('Destroy All', `${count} components destroyed`, 'destroy');
  }

  onChildDestroyed(componentId: number): void {
    this._dynamicComponents.update(components => 
      components.filter(comp => comp.id !== componentId)
    );
    this.addToLog('Child Destroyed', `Component ${componentId} removed from parent`, 'destroy');
  }
}