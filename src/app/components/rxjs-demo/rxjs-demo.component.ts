import { Component, OnInit, OnDestroy, signal, computed, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  Observable, 
  Subject, 
  BehaviorSubject, 
  ReplaySubject,
  interval, 
  timer,
  fromEvent,
  of,
  merge,
  combineLatest,
  concat,
  forkJoin,
  EMPTY
} from 'rxjs';
import {
  map,
  filter,
  tap,
  switchMap,
  mergeMap,
  concatMap,
  exhaustMap,
  debounceTime,
  distinctUntilChanged,
  throttleTime,
  take,
  takeUntil,
  skip,
  scan,
  reduce,
  shareReplay,
  retry,
  catchError,
  finalize,
  startWith,
  combineLatestWith,
  delay
} from 'rxjs/operators';

interface User {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-rxjs-demo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="rxjs-container">
      <h2>RxJS Operators & Observables Demo</h2>

      <!-- Subject Types Demo -->
      <section class="demo-section">
        <h3>Subject Types</h3>
        <div class="subject-controls">
          <input type="text" [(ngModel)]="subjectValue" placeholder="Enter value">
          <button (click)="sendToSubjects()">Send to All Subjects</button>
        </div>
        
        <div class="subject-outputs">
          <div class="subject-box">
            <h4>Subject</h4>
            <p>Latest: {{ subjectLatest() }}</p>
            <p>Count: {{ subjectCount() }}</p>
          </div>
          
          <div class="subject-box">
            <h4>BehaviorSubject</h4>
            <p>Latest: {{ behaviorSubjectLatest() }}</p>
            <p>Count: {{ behaviorSubjectCount() }}</p>
          </div>
          
          <div class="subject-box">
            <h4>ReplaySubject (Last 3)</h4>
            <div class="replay-values">
              @for (value of replaySubjectValues(); track $index) {
                <span class="replay-value">{{ value }}</span>
              }
            </div>
          </div>
        </div>
      </section>

      <!-- Search Demo with Debounce -->
      <section class="demo-section">
        <h3>Search with Debounce & Distinct</h3>
        <input 
          type="text" 
          #searchInput
          placeholder="Type to search (debounced 300ms)"
          class="search-input"
        >
        <div class="search-results">
          <p>Search term: "{{ searchTerm() }}"</p>
          <p>Search count: {{ searchCount() }}</p>
          @if (searchResults().length > 0) {
            <div class="results">
              @for (user of searchResults(); track user.id) {
                <div class="user-result">
                  <strong>{{ user.name }}</strong> - {{ user.email }}
                </div>
              }
            </div>
          }
        </div>
      </section>

      <!-- Operators Demo -->
      <section class="demo-section">
        <h3>Operator Demonstrations</h3>
        
        <div class="operator-demos">
          <div class="operator-box">
            <h4>Map & Filter</h4>
            <button (click)="demonstrateMapFilter()">Start Demo</button>
            <div class="output">
              @for (value of mapFilterResults(); track $index) {
                <span class="result-item">{{ value }}</span>
              }
            </div>
          </div>

          <div class="operator-box">
            <h4>SwitchMap vs MergeMap</h4>
            <button (click)="demonstrateSwitchMap()">SwitchMap Demo</button>
            <button (click)="demonstrateMergeMap()">MergeMap Demo</button>
            <div class="output">
              <p>SwitchMap: {{ switchMapResult() }}</p>
              <p>MergeMap: {{ mergeMapResult() }}</p>
            </div>
          </div>

          <div class="operator-box">
            <h4>CombineLatest & Merge</h4>
            <button (click)="demonstrateCombineLatest()">CombineLatest</button>
            <button (click)="demonstrateMerge()">Merge</button>
            <div class="output">
              <p>Combined: {{ combinedResult() }}</p>
              <p>Merged: {{ mergedResult() }}</p>
            </div>
          </div>

          <div class="operator-box">
            <h4>Error Handling</h4>
            <button (click)="demonstrateErrorHandling()">Trigger Error</button>
            <div class="output">
              <p>Status: {{ errorStatus() }}</p>
              <p>Result: {{ errorResult() }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Timer Observables -->
      <section class="demo-section">
        <h3>Timer & Interval Observables</h3>
        
        <div class="timer-controls">
          <button (click)="startTimer()" [disabled]="timerRunning()">Start Timer</button>
          <button (click)="stopTimer()" [disabled]="!timerRunning()">Stop Timer</button>
          <button (click)="resetTimer()">Reset</button>
        </div>
        
        <div class="timer-display">
          <p>Timer: {{ timerValue() }}s</p>
          <p>Interval: {{ intervalValue() }}</p>
          <div class="progress-bar">
            <div class="progress" [style.width.%]="progressPercentage()"></div>
          </div>
        </div>
      </section>

      <!-- Advanced Patterns -->
      <section class="demo-section">
        <h3>Advanced Patterns</h3>
        
        <div class="pattern-demos">
          <div class="pattern-box">
            <h4>Polling with exponential backoff</h4>
            <button (click)="startPolling()" [disabled]="pollingActive()">Start Polling</button>
            <button (click)="stopPolling()" [disabled]="!pollingActive()">Stop Polling</button>
            <p>Poll count: {{ pollCount() }}</p>
            <p>Status: {{ pollingStatus() }}</p>
          </div>

          <div class="pattern-box">
            <h4>Throttle vs Debounce</h4>
            <button #throttleBtn>Throttled Button (1s)</button>
            <button #debounceBtn>Debounced Button (1s)</button>
            <p>Throttle clicks: {{ throttleClicks() }}</p>
            <p>Debounce clicks: {{ debounceClicks() }}</p>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .rxjs-container {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .demo-section {
      margin-bottom: 40px;
      padding: 20px;
      border: 1px solid #ddd;
      border-radius: 8px;
      background: #f9f9f9;
    }

    .demo-section h3 {
      margin-top: 0;
      color: #333;
      border-bottom: 2px solid #007bff;
      padding-bottom: 10px;
    }

    .subject-controls {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
    }

    .subject-controls input {
      flex: 1;
      padding: 8px;
      border: 1px solid #ddd;
      border-radius: 4px;
    }

    .subject-controls button {
      padding: 8px 16px;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }

    .subject-outputs {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
    }

    .subject-box {
      padding: 15px;
      background: white;
      border-radius: 6px;
      border: 1px solid #eee;
    }

    .subject-box h4 {
      margin-top: 0;
      color: #007bff;
    }

    .replay-values {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
    }

    .replay-value {
      background: #e3f2fd;
      padding: 4px 8px;
      border-radius: 12px;
      font-size: 0.9em;
    }

    .search-input {
      width: 100%;
      padding: 12px;
      font-size: 16px;
      border: 2px solid #ddd;
      border-radius: 6px;
      margin-bottom: 15px;
    }

    .search-input:focus {
      border-color: #007bff;
      outline: none;
    }

    .search-results {
      background: white;
      padding: 15px;
      border-radius: 6px;
      border: 1px solid #eee;
    }

    .user-result {
      padding: 8px;
      border-bottom: 1px solid #eee;
    }

    .user-result:last-child {
      border-bottom: none;
    }

    .operator-demos, .pattern-demos {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
    }

    .operator-box, .pattern-box {
      background: white;
      padding: 15px;
      border-radius: 6px;
      border: 1px solid #eee;
    }

    .operator-box h4, .pattern-box h4 {
      margin-top: 0;
      color: #28a745;
    }

    .operator-box button, .pattern-box button {
      margin: 5px 5px 5px 0;
      padding: 6px 12px;
      background: #28a745;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.9em;
    }

    .operator-box button:hover, .pattern-box button:hover {
      background: #218838;
    }

    .operator-box button:disabled, .pattern-box button:disabled {
      background: #ccc;
      cursor: not-allowed;
    }

    .output {
      margin-top: 10px;
      min-height: 40px;
    }

    .result-item {
      display: inline-block;
      background: #ffc107;
      color: #212529;
      padding: 4px 8px;
      margin: 2px;
      border-radius: 4px;
      font-size: 0.9em;
    }

    .timer-controls {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
    }

    .timer-controls button {
      padding: 10px 20px;
      background: #17a2b8;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }

    .timer-controls button:disabled {
      background: #ccc;
      cursor: not-allowed;
    }

    .timer-display {
      background: white;
      padding: 20px;
      border-radius: 6px;
      border: 1px solid #eee;
    }

    .progress-bar {
      width: 100%;
      height: 20px;
      background: #e9ecef;
      border-radius: 10px;
      overflow: hidden;
      margin-top: 10px;
    }

    .progress {
      height: 100%;
      background: linear-gradient(90deg, #007bff, #28a745);
      transition: width 0.3s ease;
    }
  `]
})
export class RxJSDemoComponent implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private destroy$ = new Subject<void>();
  
  // Subjects for demonstration
  private simpleSubject = new Subject<string>();
  private behaviorSubject = new BehaviorSubject<string>('Initial Value');
  private replaySubject = new ReplaySubject<string>(3);

  // Signals for UI state
  private _subjectLatest = signal<string>('');
  private _subjectCount = signal<number>(0);
  private _behaviorSubjectLatest = signal<string>('Initial Value');
  private _behaviorSubjectCount = signal<number>(0);
  private _replaySubjectValues = signal<string[]>([]);
  
  private _searchTerm = signal<string>('');
  private _searchCount = signal<number>(0);
  private _searchResults = signal<User[]>([]);
  
  private _mapFilterResults = signal<number[]>([]);
  private _switchMapResult = signal<string>('');
  private _mergeMapResult = signal<string>('');
  private _combinedResult = signal<string>('');
  private _mergedResult = signal<string>('');
  private _errorStatus = signal<string>('Ready');
  private _errorResult = signal<string>('');
  
  private _timerValue = signal<number>(0);
  private _intervalValue = signal<number>(0);
  private _timerRunning = signal<boolean>(false);
  private _pollCount = signal<number>(0);
  private _pollingActive = signal<boolean>(false);
  private _pollingStatus = signal<string>('Stopped');
  private _throttleClicks = signal<number>(0);
  private _debounceClicks = signal<number>(0);

  // Public readonly signals
  subjectLatest = this._subjectLatest.asReadonly();
  subjectCount = this._subjectCount.asReadonly();
  behaviorSubjectLatest = this._behaviorSubjectLatest.asReadonly();
  behaviorSubjectCount = this._behaviorSubjectCount.asReadonly();
  replaySubjectValues = this._replaySubjectValues.asReadonly();
  searchTerm = this._searchTerm.asReadonly();
  searchCount = this._searchCount.asReadonly();
  searchResults = this._searchResults.asReadonly();
  mapFilterResults = this._mapFilterResults.asReadonly();
  switchMapResult = this._switchMapResult.asReadonly();
  mergeMapResult = this._mergeMapResult.asReadonly();
  combinedResult = this._combinedResult.asReadonly();
  mergedResult = this._mergedResult.asReadonly();
  errorStatus = this._errorStatus.asReadonly();
  errorResult = this._errorResult.asReadonly();
  timerValue = this._timerValue.asReadonly();
  intervalValue = this._intervalValue.asReadonly();
  timerRunning = this._timerRunning.asReadonly();
  pollCount = this._pollCount.asReadonly();
  pollingActive = this._pollingActive.asReadonly();
  pollingStatus = this._pollingStatus.asReadonly();
  throttleClicks = this._throttleClicks.asReadonly();
  debounceClicks = this._debounceClicks.asReadonly();

  // Computed
  progressPercentage = computed(() => Math.min((this._timerValue() / 30) * 100, 100));

  // Form properties
  subjectValue = '';

  // Mock data
  private mockUsers: User[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com' },
    { id: 4, name: 'Alice Brown', email: 'alice@example.com' },
    { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com' }
  ];

  private pollingSubscription?: any;

  ngOnInit(): void {
    this.setupSubjectSubscriptions();
    this.setupSearchDemo();
    this.setupTimerDemo();
    this.setupButtonDemos();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private setupSubjectSubscriptions(): void {
    // Simple Subject
    this.simpleSubject
      .pipe(takeUntil(this.destroy$))
      .subscribe(value => {
        this._subjectLatest.set(value);
        this._subjectCount.update(count => count + 1);
      });

    // BehaviorSubject
    this.behaviorSubject
      .pipe(takeUntil(this.destroy$))
      .subscribe(value => {
        this._behaviorSubjectLatest.set(value);
        this._behaviorSubjectCount.update(count => count + 1);
      });

    // ReplaySubject
    this.replaySubject
      .pipe(
        takeUntil(this.destroy$),
        scan((acc: string[], value: string) => {
          const newAcc = [...acc, value];
          return newAcc.slice(-3); // Keep only last 3
        }, [])
      )
      .subscribe(values => {
        this._replaySubjectValues.set(values);
      });
  }

  private setupSearchDemo(): void {
    // This would typically be set up with ViewChild and fromEvent
    // For demo purposes, we'll simulate it
    if (isPlatformBrowser(this.platformId)) {
      timer(0, 100)
        .pipe(
          takeUntil(this.destroy$),
          map(() => {
            const input = document.querySelector('.search-input') as HTMLInputElement;
            return input ? input.value : '';
          }),
          debounceTime(300),
          distinctUntilChanged(),
          tap(term => {
            this._searchTerm.set(term);
            this._searchCount.update(count => count + 1);
          }),
          switchMap(term => this.searchUsers(term))
        )
        .subscribe(results => {
          this._searchResults.set(results);
        });
    }
  }

  private setupTimerDemo(): void {
    interval(1000)
      .pipe(
        takeUntil(this.destroy$),
        filter(() => this._timerRunning()),
        tap(() => this._timerValue.update(v => v + 1))
      )
      .subscribe();

    interval(500)
      .pipe(
        takeUntil(this.destroy$),
        tap(() => this._intervalValue.update(v => v + 1))
      )
      .subscribe();
  }

  private setupButtonDemos(): void {
    if (isPlatformBrowser(this.platformId)) {
      // Throttle demo
      timer(0, 100)
        .pipe(
          takeUntil(this.destroy$),
          switchMap(() => {
            const btn = document.querySelector('button[throttleBtn]') as HTMLButtonElement;
            return btn ? fromEvent(btn, 'click') : EMPTY;
          }),
          throttleTime(1000)
        )
        .subscribe(() => {
          this._throttleClicks.update(count => count + 1);
        });

      // Debounce demo
      timer(0, 100)
        .pipe(
          takeUntil(this.destroy$),
          switchMap(() => {
            const btn = document.querySelector('button[debounceBtn]') as HTMLButtonElement;
            return btn ? fromEvent(btn, 'click') : EMPTY;
          }),
          debounceTime(1000)
        )
        .subscribe(() => {
          this._debounceClicks.update(count => count + 1);
        });
    }
  }

  sendToSubjects(): void {
    if (!this.subjectValue.trim()) return;

    this.simpleSubject.next(this.subjectValue);
    this.behaviorSubject.next(this.subjectValue);
    this.replaySubject.next(this.subjectValue);
    
    this.subjectValue = '';
  }

  demonstrateMapFilter(): void {
    of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10)
      .pipe(
        map(x => x * 2),
        filter(x => x > 10),
        takeUntil(this.destroy$)
      )
      .subscribe(results => {
        this._mapFilterResults.update(current => [...current, results]);
      });
  }

  demonstrateSwitchMap(): void {
    of('a', 'b', 'c')
      .pipe(
        switchMap(letter => 
          timer(1000).pipe(
            map(() => `SwitchMap: ${letter.toUpperCase()}`)
          )
        ),
        takeUntil(this.destroy$)
      )
      .subscribe(result => {
        this._switchMapResult.set(result);
      });
  }

  demonstrateMergeMap(): void {
    of('x', 'y', 'z')
      .pipe(
        mergeMap(letter => 
          timer(1000).pipe(
            map(() => `MergeMap: ${letter.toUpperCase()}`)
          )
        ),
        takeUntil(this.destroy$)
      )
      .subscribe(result => {
        this._mergeMapResult.set(result);
      });
  }

  demonstrateCombineLatest(): void {
    const obs1$ = timer(1000).pipe(map(() => 'First'));
    const obs2$ = timer(2000).pipe(map(() => 'Second'));
    
    combineLatest([obs1$, obs2$])
      .pipe(
        map(([first, second]) => `${first} + ${second}`),
        takeUntil(this.destroy$)
      )
      .subscribe(result => {
        this._combinedResult.set(result);
      });
  }

  demonstrateMerge(): void {
    const obs1$ = timer(1000).pipe(map(() => 'Stream 1'));
    const obs2$ = timer(1500).pipe(map(() => 'Stream 2'));
    
    merge(obs1$, obs2$)
      .pipe(takeUntil(this.destroy$))
      .subscribe(result => {
        this._mergedResult.set(result);
      });
  }

  demonstrateErrorHandling(): void {
    this._errorStatus.set('Loading...');
    
    of('data')
      .pipe(
        delay(1000),
        map(() => {
          throw new Error('Simulated error');
        }),
        retry(2),
        catchError(error => {
          this._errorStatus.set('Error caught');
          return of('Fallback value');
        }),
        finalize(() => {
          console.log('Finally block executed');
        }),
        takeUntil(this.destroy$)
      )
      .subscribe({
        next: result => {
          this._errorResult.set(result);
          this._errorStatus.set('Success');
        },
        error: error => {
          this._errorStatus.set('Failed');
          this._errorResult.set(error.message);
        }
      });
  }

  startTimer(): void {
    this._timerRunning.set(true);
  }

  stopTimer(): void {
    this._timerRunning.set(false);
  }

  resetTimer(): void {
    this._timerValue.set(0);
    this._timerRunning.set(false);
  }

  startPolling(): void {
    this._pollingActive.set(true);
    this._pollingStatus.set('Polling...');
    
    this.pollingSubscription = timer(0, 2000)
      .pipe(
        takeUntil(this.destroy$),
        switchMap(() => 
          timer(500).pipe(
            map(() => Math.random() > 0.7 ? 'success' : 'error'),
            retry(3),
            catchError(() => of('failed'))
          )
        )
      )
      .subscribe(result => {
        this._pollCount.update(count => count + 1);
        this._pollingStatus.set(`Last result: ${result}`);
      });
  }

  stopPolling(): void {
    this._pollingActive.set(false);
    this._pollingStatus.set('Stopped');
    if (this.pollingSubscription) {
      this.pollingSubscription.unsubscribe();
    }
  }

  private searchUsers(term: string): Observable<User[]> {
    if (!term.trim()) {
      return of([]);
    }
    
    return of(this.mockUsers).pipe(
      map(users => 
        users.filter(user =>
          user.name.toLowerCase().includes(term.toLowerCase()) ||
          user.email.toLowerCase().includes(term.toLowerCase())
        )
      ),
      delay(200) // Simulate API delay
    );
  }
}