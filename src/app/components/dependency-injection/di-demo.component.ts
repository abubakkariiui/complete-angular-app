import { Component, Injectable, inject, InjectionToken, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

// Injection Tokens
export const API_CONFIG = new InjectionToken<ApiConfig>('api.config');
export const FEATURE_FLAGS = new InjectionToken<FeatureFlags>('feature.flags');

// Interfaces
interface ApiConfig {
  baseUrl: string;
  timeout: number;
  retries: number;
}

interface FeatureFlags {
  enableNewFeature: boolean;
  enableBetaMode: boolean;
  maxCacheSize: number;
}

// Services
@Injectable({
  providedIn: 'root'
})
export class LoggerService {
  private logs: string[] = [];

  log(message: string): void {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] ${message}`;
    this.logs.push(logEntry);
    console.log(logEntry);
  }

  getLogs(): string[] {
    return [...this.logs];
  }

  clearLogs(): void {
    this.logs = [];
    this.log('Logs cleared');
  }
}

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  private apiConfig = inject(API_CONFIG);
  private featureFlags = inject(FEATURE_FLAGS);
  private logger = inject(LoggerService);

  constructor() {
    this.logger.log('ConfigService initialized');
  }

  getApiConfig(): ApiConfig {
    return this.apiConfig;
  }

  getFeatureFlags(): FeatureFlags {
    return this.featureFlags;
  }

  isFeatureEnabled(feature: keyof FeatureFlags): boolean {
    const enabled = this.featureFlags[feature];
    this.logger.log(`Feature '${feature}' is ${enabled ? 'enabled' : 'disabled'}`);
    return !!enabled;
  }
}

@Injectable()
export class UserService {
  private logger = inject(LoggerService);
  private config = inject(ConfigService);

  private users = [
    { id: 1, name: 'John Doe', role: 'admin' },
    { id: 2, name: 'Jane Smith', role: 'user' },
    { id: 3, name: 'Bob Johnson', role: 'moderator' }
  ];

  constructor() {
    this.logger.log('UserService initialized');
  }

  getUsers() {
    this.logger.log(`Fetching users from ${this.config.getApiConfig().baseUrl}`);
    return this.users;
  }

  addUser(name: string, role: string) {
    const newUser = {
      id: this.users.length + 1,
      name,
      role
    };
    this.users.push(newUser);
    this.logger.log(`User added: ${name} (${role})`);
    return newUser;
  }
}

@Injectable()
export class CacheService {
  private logger = inject(LoggerService);
  private featureFlags = inject(FEATURE_FLAGS);
  private cache = new Map<string, any>();

  constructor() {
    this.logger.log('CacheService initialized');
  }

  set(key: string, value: any): void {
    if (this.cache.size >= this.featureFlags.maxCacheSize) {
      const firstKey = this.cache.keys().next().value;
      if (firstKey !== undefined) {
        this.cache.delete(firstKey);
        this.logger.log(`Cache limit reached, removed oldest entry: ${firstKey}`);
      }
    }
    
    this.cache.set(key, value);
    this.logger.log(`Cache set: ${key}`);
  }

  get(key: string): any {
    const value = this.cache.get(key);
    this.logger.log(`Cache ${value ? 'hit' : 'miss'}: ${key}`);
    return value;
  }

  clear(): void {
    this.cache.clear();
    this.logger.log('Cache cleared');
  }

  getStats() {
    return {
      size: this.cache.size,
      maxSize: this.featureFlags.maxCacheSize,
      keys: Array.from(this.cache.keys())
    };
  }
}

@Component({
  selector: 'app-di-demo',
  standalone: true,
  imports: [CommonModule],
  providers: [
    UserService,
    CacheService
  ],
  template: `
    <div class="di-container">
      <h2>Dependency Injection Demo</h2>

      <!-- Service Information -->
      <section class="demo-section">
        <h3>Injected Services</h3>
        <div class="services-grid">
          <div class="service-card">
            <h4>Logger Service</h4>
            <p>Singleton service for application logging</p>
            <div class="service-actions">
              <button (click)="testLogger()" class="btn btn-primary">Test Logging</button>
              <button (click)="clearLogs()" class="btn btn-outline">Clear Logs</button>
            </div>
          </div>

          <div class="service-card">
            <h4>Config Service</h4>
            <p>Configuration management with injection tokens</p>
            <div class="config-details">
              <p><strong>API URL:</strong> {{ apiConfig.baseUrl }}</p>
              <p><strong>Timeout:</strong> {{ apiConfig.timeout }}ms</p>
              <p><strong>Retries:</strong> {{ apiConfig.retries }}</p>
            </div>
          </div>

          <div class="service-card">
            <h4>User Service</h4>
            <p>User management with dependency injection</p>
            <div class="service-actions">
              <button (click)="loadUsers()" class="btn btn-primary">Load Users</button>
              <button (click)="addRandomUser()" class="btn btn-success">Add User</button>
            </div>
            <div class="user-count">Users: {{ users.length }}</div>
          </div>

          <div class="service-card">
            <h4>Cache Service</h4>
            <p>Caching with configurable limits</p>
            <div class="cache-stats">
              <p><strong>Size:</strong> {{ cacheStats.size }}/{{ cacheStats.maxSize }}</p>
              <p><strong>Keys:</strong> {{ cacheStats.keys.join(', ') || 'None' }}</p>
            </div>
            <div class="service-actions">
              <button (click)="testCache()" class="btn btn-primary">Test Cache</button>
              <button (click)="clearCache()" class="btn btn-outline">Clear Cache</button>
            </div>
          </div>
        </div>
      </section>

      <!-- Feature Flags -->
      <section class="demo-section">
        <h3>Feature Flags (Injection Tokens)</h3>
        <div class="feature-flags">
          <div class="flag-item" [class.enabled]="featureFlags.enableNewFeature">
            <span class="flag-name">New Feature</span>
            <span class="flag-status">{{ featureFlags.enableNewFeature ? 'Enabled' : 'Disabled' }}</span>
          </div>
          <div class="flag-item" [class.enabled]="featureFlags.enableBetaMode">
            <span class="flag-name">Beta Mode</span>
            <span class="flag-status">{{ featureFlags.enableBetaMode ? 'Enabled' : 'Disabled' }}</span>
          </div>
          <div class="flag-item enabled">
            <span class="flag-name">Max Cache Size</span>
            <span class="flag-status">{{ featureFlags.maxCacheSize }}</span>
          </div>
        </div>
        
        <div class="feature-actions">
          <button (click)="checkFeature('enableNewFeature')" class="btn btn-info">
            Check New Feature
          </button>
          <button (click)="checkFeature('enableBetaMode')" class="btn btn-info">
            Check Beta Mode
          </button>
        </div>
      </section>

      <!-- Users Display -->
      <section class="demo-section">
        <h3>Users ({{ users.length }})</h3>
        <div class="users-grid">
          @for (user of users; track user.id) {
            <div class="user-card">
              <h4>{{ user.name }}</h4>
              <span class="user-role" [class]="'role-' + user.role">{{ user.role }}</span>
            </div>
          } @empty {
            <p class="empty-state">No users loaded. Click "Load Users" to fetch data.</p>
          }
        </div>
      </section>

      <!-- Logger Output -->
      <section class="demo-section">
        <h3>Logger Output</h3>
        <div class="logger-output">
          @for (log of logs; track $index) {
            <div class="log-entry">{{ log }}</div>
          } @empty {
            <p class="empty-state">No logs yet. Interact with services to see logs.</p>
          }
        </div>
      </section>

      <!-- DI Concepts -->
      <section class="demo-section">
        <h3>Dependency Injection Concepts Demonstrated</h3>
        <div class="concepts-grid">
          <div class="concept-card">
            <h4>🔧 Service Injection</h4>
            <p>Services are injected using the <code>inject()</code> function in constructors and methods.</p>
          </div>
          
          <div class="concept-card">
            <h4>🎯 Injection Tokens</h4>
            <p>Custom tokens (<code>API_CONFIG</code>, <code>FEATURE_FLAGS</code>) provide type-safe configuration injection.</p>
          </div>
          
          <div class="concept-card">
            <h4>🏗️ Provider Configuration</h4>
            <p>Services and values are provided at component level with different strategies.</p>
          </div>
          
          <div class="concept-card">
            <h4>🔄 Service Dependencies</h4>
            <p>Services can depend on other services, creating a dependency graph resolved by Angular.</p>
          </div>
          
          <div class="concept-card">
            <h4>🎪 Singleton Pattern</h4>
            <p>Root-level services (<code>providedIn: 'root'</code>) are singletons across the application.</p>
          </div>
          
          <div class="concept-card">
            <h4>🏷️ Provider Scope</h4>
            <p>Component-level providers create new instances for each component instance.</p>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .di-container {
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

    /* Services Grid */
    .services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
    }

    .service-card {
      background: white;
      padding: 20px;
      border-radius: 8px;
      border: 1px solid #dee2e6;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }

    .service-card h4 {
      margin-top: 0;
      color: #007bff;
      margin-bottom: 10px;
    }

    .service-card p {
      color: #6c757d;
      margin-bottom: 15px;
      font-size: 0.9rem;
    }

    .service-actions {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 15px;
    }

    .config-details p {
      margin: 5px 0;
      font-size: 0.85rem;
      color: #495057;
    }

    .user-count {
      margin-top: 10px;
      font-weight: 600;
      color: #28a745;
    }

    .cache-stats p {
      margin: 5px 0;
      font-size: 0.85rem;
      color: #495057;
    }

    /* Feature Flags */
    .feature-flags {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
      margin-bottom: 20px;
    }

    .flag-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px;
      background: white;
      border-radius: 6px;
      border-left: 4px solid #dc3545;
    }

    .flag-item.enabled {
      border-left-color: #28a745;
    }

    .flag-name {
      font-weight: 500;
      color: #495057;
    }

    .flag-status {
      font-weight: 600;
      color: #007bff;
    }

    .feature-actions {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }

    /* Users Grid */
    .users-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 15px;
    }

    .user-card {
      background: white;
      padding: 15px;
      border-radius: 6px;
      border: 1px solid #dee2e6;
      text-align: center;
    }

    .user-card h4 {
      margin: 0 0 10px 0;
      color: #495057;
    }

    .user-role {
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 0.8rem;
      font-weight: 600;
      text-transform: uppercase;
    }

    .role-admin {
      background: #dc3545;
      color: white;
    }

    .role-user {
      background: #007bff;
      color: white;
    }

    .role-moderator {
      background: #28a745;
      color: white;
    }

    /* Logger Output */
    .logger-output {
      background: #2d3748;
      color: #e2e8f0;
      padding: 15px;
      border-radius: 6px;
      font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
      font-size: 0.8rem;
      max-height: 300px;
      overflow-y: auto;
    }

    .log-entry {
      margin-bottom: 5px;
      padding: 2px 0;
      border-bottom: 1px solid #4a5568;
    }

    .log-entry:last-child {
      border-bottom: none;
    }

    /* Concepts Grid */
    .concepts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
    }

    .concept-card {
      background: white;
      padding: 20px;
      border-radius: 8px;
      border: 1px solid #dee2e6;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }

    .concept-card h4 {
      margin-top: 0;
      color: #495057;
      font-size: 1.1rem;
    }

    .concept-card p {
      color: #6c757d;
      line-height: 1.5;
      margin: 0;
      font-size: 0.9rem;
    }

    .concept-card code {
      background: #f8f9fa;
      padding: 2px 4px;
      border-radius: 3px;
      font-size: 0.85em;
      color: #e83e8c;
    }

    /* Buttons */
    .btn {
      padding: 8px 16px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.9rem;
      font-weight: 500;
      transition: all 0.3s ease;
      text-decoration: none;
      display: inline-block;
    }

    .btn-primary {
      background: #007bff;
      color: white;
    }

    .btn-primary:hover {
      background: #0056b3;
    }

    .btn-success {
      background: #28a745;
      color: white;
    }

    .btn-success:hover {
      background: #1e7e34;
    }

    .btn-info {
      background: #17a2b8;
      color: white;
    }

    .btn-info:hover {
      background: #138496;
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

    .empty-state {
      text-align: center;
      color: #6c757d;
      font-style: italic;
      margin: 20px 0;
    }

    /* Dark Theme */
    :global(.dark-theme) .demo-section {
      background: #2d2d2d;
      border-color: #404040;
    }

    :global(.dark-theme) .demo-section h3 {
      color: #e0e0e0;
    }

    :global(.dark-theme) .service-card,
    :global(.dark-theme) .flag-item,
    :global(.dark-theme) .user-card,
    :global(.dark-theme) .concept-card {
      background: #3d3d3d;
      border-color: #404040;
      color: #e0e0e0;
    }

    :global(.dark-theme) .service-card h4,
    :global(.dark-theme) .concept-card h4 {
      color: #64b5f6;
    }

    :global(.dark-theme) .service-card p,
    :global(.dark-theme) .concept-card p {
      color: #b0b0b0;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .services-grid,
      .concepts-grid {
        grid-template-columns: 1fr;
      }

      .service-actions,
      .feature-actions {
        flex-direction: column;
      }

      .btn {
        width: 100%;
        text-align: center;
      }
    }
  `]
})
export class DIDemoComponent implements OnInit {
  // Injected services
  private userService = inject(UserService);
  private cacheService = inject(CacheService);
  private configService = inject(ConfigService);
  private loggerService = inject(LoggerService);

  // Component state
  users: any[] = [];
  logs: string[] = [];
  cacheStats: any = { size: 0, maxSize: 0, keys: [] };
  apiConfig: ApiConfig;
  featureFlags: FeatureFlags;

  constructor() {
    this.apiConfig = this.configService.getApiConfig();
    this.featureFlags = this.configService.getFeatureFlags();
    this.updateCacheStats();
    this.loggerService.log('DIDemoComponent initialized');
  }

  ngOnInit(): void {
    this.refreshLogs();
    this.loggerService.log('DIDemoComponent ngOnInit completed');
  }

  testLogger(): void {
    this.loggerService.log('Test log message from DI Demo');
    this.loggerService.log(`Random number: ${Math.floor(Math.random() * 1000)}`);
    this.refreshLogs();
  }

  clearLogs(): void {
    this.loggerService.clearLogs();
    this.refreshLogs();
  }

  loadUsers(): void {
    this.users = this.userService.getUsers();
    this.refreshLogs();
  }

  addRandomUser(): void {
    const names = ['Alice Johnson', 'Bob Wilson', 'Carol Davis', 'David Brown', 'Eva Martinez'];
    const roles = ['user', 'moderator', 'admin'];
    
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomRole = roles[Math.floor(Math.random() * roles.length)];
    
    this.userService.addUser(randomName, randomRole);
    this.users = this.userService.getUsers();
    this.refreshLogs();
  }

  testCache(): void {
    const key = `test-${Date.now()}`;
    const value = `cached-value-${Math.random()}`;
    
    this.cacheService.set(key, value);
    const retrieved = this.cacheService.get(key);
    
    this.loggerService.log(`Cache test: stored "${value}", retrieved "${retrieved}"`);
    this.updateCacheStats();
    this.refreshLogs();
  }

  clearCache(): void {
    this.cacheService.clear();
    this.updateCacheStats();
    this.refreshLogs();
  }

  checkFeature(feature: keyof FeatureFlags): void {
    this.configService.isFeatureEnabled(feature);
    this.refreshLogs();
  }

  private refreshLogs(): void {
    this.logs = this.loggerService.getLogs();
  }

  private updateCacheStats(): void {
    this.cacheStats = this.cacheService.getStats();
  }
}