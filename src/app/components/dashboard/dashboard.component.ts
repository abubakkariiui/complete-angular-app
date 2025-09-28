import { Component, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DataService } from '../../services/data.service';
import { LocalStorageService } from '../../services/local-storage.service';

interface FeatureCard {
  title: string;
  description: string;
  icon: string;
  route: string;
  color: string;
  features: string[];
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard-container">
      <div class="hero-section">
        <div class="hero-content">
          <h1 class="hero-title">
            Complete Angular {{ angularVersion }} Demo App
          </h1>
          <p class="hero-subtitle">
            Explore all the latest Angular features, patterns, and best practices in one comprehensive demo application.
          </p>
          <div class="hero-stats">
            <div class="stat">
              <span class="stat-number">{{ featureCards.length }}</span>
              <span class="stat-label">Demo Sections</span>
            </div>
            <div class="stat">
              <span class="stat-number">{{ totalUsers() }}</span>
              <span class="stat-label">Sample Users</span>
            </div>
            <div class="stat">
              <span class="stat-number">{{ storageKeys().length }}</span>
              <span class="stat-label">Storage Items</span>
            </div>
          </div>
        </div>
        <div class="hero-visual">
          <div class="angular-logo">🅰️</div>
          <div class="feature-bubbles">
            <div class="bubble bubble-1">Signals</div>
            <div class="bubble bubble-2">RxJS</div>
            <div class="bubble bubble-3">Forms</div>
            <div class="bubble bubble-4">Pipes</div>
            <div class="bubble bubble-5">Directives</div>
            <div class="bubble bubble-6">DI</div>
          </div>
        </div>
      </div>

      <div class="features-section">
        <h2 class="section-title">Explore Angular Features</h2>
        <div class="features-grid">
          @for (card of featureCards; track card.route) {
            <div class="feature-card" [style.border-left-color]="card.color">
              <div class="card-header">
                <span class="card-icon">{{ card.icon }}</span>
                <h3 class="card-title">{{ card.title }}</h3>
              </div>
              
              <p class="card-description">{{ card.description }}</p>
              
              <div class="card-features">
                <div class="features-title">Includes:</div>
                <ul class="features-list">
                  @for (feature of card.features; track feature) {
                    <li>{{ feature }}</li>
                  }
                </ul>
              </div>
              
              <div class="card-actions">
                <a [routerLink]="card.route" class="card-button" [style.background]="card.color">
                  Explore Demo
                  <span class="button-arrow">→</span>
                </a>
              </div>
            </div>
          }
        </div>
      </div>

      <div class="quick-start-section">
        <h2 class="section-title">Quick Start Guide</h2>
        <div class="quick-start-grid">
          <div class="quick-start-card">
            <div class="step-number">1</div>
            <h3>Navigate the Sidebar</h3>
            <p>Use the hamburger menu (☰) to open the sidebar and explore different demo sections.</p>
          </div>
          
          <div class="quick-start-card">
            <div class="step-number">2</div>
            <h3>Try Interactive Features</h3>
            <p>Each demo includes interactive elements, forms, and real-time updates to showcase Angular capabilities.</p>
          </div>
          
          <div class="quick-start-card">
            <div class="step-number">3</div>
            <h3>Toggle Dark Mode</h3>
            <p>Switch between light and dark themes using the theme toggle (🌙/☀️) in the header.</p>
          </div>
          
          <div class="quick-start-card">
            <div class="step-number">4</div>
            <h3>Check the Code</h3>
            <p>All components demonstrate real Angular patterns with TypeScript, RxJS, and modern best practices.</p>
          </div>
        </div>
      </div>

      <div class="tech-stack-section">
        <h2 class="section-title">Technology Stack</h2>
        <div class="tech-stack">
          <div class="tech-category">
            <h3>Core</h3>
            <div class="tech-items">
              <span class="tech-item">Angular {{ angularVersion }}</span>
              <span class="tech-item">TypeScript</span>
              <span class="tech-item">RxJS</span>
              <span class="tech-item">Standalone Components</span>
            </div>
          </div>
          
          <div class="tech-category">
            <h3>State Management</h3>
            <div class="tech-items">
              <span class="tech-item">Angular Signals</span>
              <span class="tech-item">Services</span>
              <span class="tech-item">Local Storage</span>
              <span class="tech-item">HTTP Client</span>
            </div>
          </div>
          
          <div class="tech-category">
            <h3>UI & UX</h3>
            <div class="tech-items">
              <span class="tech-item">CSS Grid & Flexbox</span>
              <span class="tech-item">Dark/Light Theme</span>
              <span class="tech-item">Responsive Design</span>
              <span class="tech-item">Animations</span>
            </div>
          </div>
          
          <div class="tech-category">
            <h3>Development</h3>
            <div class="tech-items">
              <span class="tech-item">Lazy Loading</span>
              <span class="tech-item">Interceptors</span>
              <span class="tech-item">Guards & Resolvers</span>
              <span class="tech-item">Dependency Injection</span>
            </div>
          </div>
        </div>
      </div>

      <div class="footer-section">
        <div class="footer-content">
          <p class="footer-text">
            This demo application showcases Angular {{ angularVersion }} features and best practices.
            Built with ❤️ to demonstrate modern Angular development patterns.
          </p>
          <div class="footer-links">
            <a href="https://angular.dev" target="_blank" rel="noopener">Angular Docs</a>
            <a href="https://github.com/angular/angular" target="_blank" rel="noopener">GitHub</a>
            <a href="https://blog.angular.io" target="_blank" rel="noopener">Blog</a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
    }

    /* Hero Section */
    .hero-section {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 3rem;
      align-items: center;
      margin-bottom: 4rem;
      padding: 3rem 2rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 16px;
      color: white;
      position: relative;
      overflow: hidden;
    }

    .hero-section::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="50" cy="50" r="1" fill="white" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
      pointer-events: none;
    }

    .hero-content {
      position: relative;
      z-index: 1;
    }

    .hero-title {
      font-size: 3rem;
      font-weight: 700;
      margin: 0 0 1rem 0;
      line-height: 1.2;
    }

    .hero-subtitle {
      font-size: 1.2rem;
      margin: 0 0 2rem 0;
      opacity: 0.9;
      line-height: 1.5;
    }

    .hero-stats {
      display: flex;
      gap: 2rem;
    }

    .stat {
      text-align: center;
    }

    .stat-number {
      display: block;
      font-size: 2.5rem;
      font-weight: 700;
      color: #ffd700;
    }

    .stat-label {
      display: block;
      font-size: 0.9rem;
      opacity: 0.8;
      margin-top: 0.25rem;
    }

    .hero-visual {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      height: 300px;
    }

    .angular-logo {
      font-size: 8rem;
      text-shadow: 0 0 30px rgba(255,255,255,0.3);
      animation: float 3s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
    }

    .feature-bubbles {
      position: absolute;
      width: 100%;
      height: 100%;
    }

    .bubble {
      position: absolute;
      padding: 0.5rem 1rem;
      background: rgba(255,255,255,0.2);
      border-radius: 20px;
      backdrop-filter: blur(10px);
      font-size: 0.8rem;
      font-weight: 600;
      animation: bubble-float 4s ease-in-out infinite;
    }

    .bubble-1 { top: 10%; left: 20%; animation-delay: 0s; }
    .bubble-2 { top: 20%; right: 10%; animation-delay: 0.5s; }
    .bubble-3 { bottom: 30%; left: 10%; animation-delay: 1s; }
    .bubble-4 { bottom: 20%; right: 20%; animation-delay: 1.5s; }
    .bubble-5 { top: 50%; left: 5%; animation-delay: 2s; }
    .bubble-6 { top: 40%; right: 5%; animation-delay: 2.5s; }

    @keyframes bubble-float {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-15px) rotate(5deg); }
    }

    /* Features Section */
    .features-section {
      margin-bottom: 4rem;
    }

    .section-title {
      font-size: 2.5rem;
      font-weight: 700;
      text-align: center;
      margin: 0 0 3rem 0;
      color: #333;
      position: relative;
    }

    .section-title::after {
      content: '';
      display: block;
      width: 80px;
      height: 4px;
      background: linear-gradient(45deg, #667eea, #764ba2);
      margin: 1rem auto 0;
      border-radius: 2px;
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 2rem;
    }

    .feature-card {
      background: white;
      border-radius: 12px;
      padding: 2rem;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
      border-left: 4px solid #007bff;
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }

    .feature-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: linear-gradient(90deg, transparent, currentColor, transparent);
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .feature-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 30px rgba(0,0,0,0.15);
    }

    .feature-card:hover::before {
      opacity: 0.6;
    }

    .card-header {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 1rem;
    }

    .card-icon {
      font-size: 2.5rem;
    }

    .card-title {
      font-size: 1.4rem;
      font-weight: 600;
      margin: 0;
      color: #333;
    }

    .card-description {
      color: #666;
      line-height: 1.6;
      margin: 0 0 1.5rem 0;
    }

    .card-features {
      margin-bottom: 2rem;
    }

    .features-title {
      font-weight: 600;
      color: #333;
      margin-bottom: 0.5rem;
    }

    .features-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .features-list li {
      padding: 0.25rem 0;
      color: #666;
      position: relative;
      padding-left: 1.5rem;
    }

    .features-list li::before {
      content: '✓';
      position: absolute;
      left: 0;
      color: #28a745;
      font-weight: bold;
    }

    .card-actions {
      margin-top: auto;
    }

    .card-button {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.5rem;
      background: #007bff;
      color: white;
      text-decoration: none;
      border-radius: 8px;
      font-weight: 500;
      transition: all 0.3s ease;
    }

    .card-button:hover {
      background: #0056b3;
      transform: translateX(2px);
    }

    .button-arrow {
      transition: transform 0.3s ease;
    }

    .card-button:hover .button-arrow {
      transform: translateX(4px);
    }

    /* Quick Start Section */
    .quick-start-section {
      margin-bottom: 4rem;
      padding: 3rem 2rem;
      background: #f8f9fa;
      border-radius: 16px;
    }

    .quick-start-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
    }

    .quick-start-card {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      text-align: center;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);
      transition: all 0.3s ease;
    }

    .quick-start-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    }

    .step-number {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 50px;
      height: 50px;
      background: linear-gradient(45deg, #667eea, #764ba2);
      color: white;
      border-radius: 50%;
      font-size: 1.5rem;
      font-weight: 700;
      margin-bottom: 1rem;
    }

    .quick-start-card h3 {
      font-size: 1.25rem;
      font-weight: 600;
      margin: 0 0 1rem 0;
      color: #333;
    }

    .quick-start-card p {
      color: #666;
      line-height: 1.5;
      margin: 0;
    }

    /* Tech Stack Section */
    .tech-stack-section {
      margin-bottom: 4rem;
    }

    .tech-stack {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
    }

    .tech-category {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);
      border-top: 4px solid #007bff;
    }

    .tech-category h3 {
      font-size: 1.25rem;
      font-weight: 600;
      margin: 0 0 1.5rem 0;
      color: #333;
    }

    .tech-items {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .tech-item {
      padding: 0.5rem 1rem;
      background: #f8f9fa;
      border-radius: 6px;
      color: #495057;
      font-size: 0.9rem;
      font-weight: 500;
      border-left: 3px solid #007bff;
    }

    /* Footer Section */
    .footer-section {
      text-align: center;
      padding: 3rem 0;
      border-top: 1px solid #e9ecef;
    }

    .footer-text {
      font-size: 1.1rem;
      color: #666;
      margin: 0 0 2rem 0;
      line-height: 1.6;
    }

    .footer-links {
      display: flex;
      justify-content: center;
      gap: 2rem;
    }

    .footer-links a {
      color: #007bff;
      text-decoration: none;
      font-weight: 500;
      transition: color 0.3s ease;
    }

    .footer-links a:hover {
      color: #0056b3;
      text-decoration: underline;
    }

    /* Dark Theme */
    :global(.dark-theme) .dashboard-container {
      color: #e0e0e0;
    }

    :global(.dark-theme) .section-title {
      color: #e0e0e0;
    }

    :global(.dark-theme) .feature-card {
      background: #2d2d2d;
      box-shadow: 0 4px 20px rgba(0,0,0,0.3);
    }

    :global(.dark-theme) .card-title {
      color: #e0e0e0;
    }

    :global(.dark-theme) .card-description,
    :global(.dark-theme) .features-list li {
      color: #b0b0b0;
    }

    :global(.dark-theme) .features-title {
      color: #e0e0e0;
    }

    :global(.dark-theme) .quick-start-section {
      background: #2d2d2d;
    }

    :global(.dark-theme) .quick-start-card {
      background: #3d3d3d;
    }

    :global(.dark-theme) .quick-start-card h3 {
      color: #e0e0e0;
    }

    :global(.dark-theme) .quick-start-card p {
      color: #b0b0b0;
    }

    :global(.dark-theme) .tech-category {
      background: #2d2d2d;
    }

    :global(.dark-theme) .tech-category h3 {
      color: #e0e0e0;
    }

    :global(.dark-theme) .tech-item {
      background: #3d3d3d;
      color: #b0b0b0;
    }

    :global(.dark-theme) .footer-section {
      border-top-color: #404040;
    }

    :global(.dark-theme) .footer-text {
      color: #b0b0b0;
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      .dashboard-container {
        padding: 1rem;
      }

      .hero-section {
        grid-template-columns: 1fr;
        text-align: center;
        padding: 2rem 1rem;
      }

      .hero-title {
        font-size: 2rem;
      }

      .hero-stats {
        justify-content: center;
        gap: 1rem;
      }

      .features-grid {
        grid-template-columns: 1fr;
      }

      .quick-start-grid {
        grid-template-columns: 1fr;
      }

      .tech-stack {
        grid-template-columns: 1fr;
      }

      .footer-links {
        flex-direction: column;
        gap: 1rem;
      }
    }

    @media (max-width: 480px) {
      .hero-title {
        font-size: 1.5rem;
      }

      .hero-subtitle {
        font-size: 1rem;
      }

      .stat-number {
        font-size: 2rem;
      }

      .angular-logo {
        font-size: 6rem;
      }

      .feature-card {
        padding: 1.5rem;
      }

      .quick-start-card {
        padding: 1.5rem;
      }

      .tech-category {
        padding: 1.5rem;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  angularVersion = '19';
  
  // Computed properties using signals
  totalUsers = computed(() => this.dataService.users().length);
  storageKeys = computed(() => this.localStorageService.getAllKeys());

  featureCards: FeatureCard[] = [
    {
      title: 'Parent-Child Communication',
      description: 'Explore different ways components can communicate with each other using modern Angular patterns.',
      icon: '↔️',
      route: '/parent-child',
      color: '#28a745',
      features: [
        'Input/Output decorators',
        'Angular Signals',
        'Event emitters',
        'Two-way binding',
        'ViewChild & ViewChildren'
      ]
    },
    {
      title: 'RxJS & Observables',
      description: 'Master reactive programming with RxJS operators, subjects, and observable patterns.',
      icon: '🔄',
      route: '/rxjs-demo',
      color: '#17a2b8',
      features: [
        'Observable operators',
        'Subject types',
        'Error handling',
        'Async patterns',
        'Real-time updates'
      ]
    },
    {
      title: 'Reactive Forms',
      description: 'Build complex forms with validation, dynamic controls, and advanced form patterns.',
      icon: '📝',
      route: '/reactive-forms',
      color: '#6610f2',
      features: [
        'FormBuilder & FormArray',
        'Custom validators',
        'Dynamic form controls',
        'Form state management',
        'Async validation'
      ]
    },
    {
      title: 'Template-Driven Forms',
      description: 'Create forms using Angular template syntax with two-way data binding.',
      icon: '📋',
      route: '/template-forms',
      color: '#fd7e14',
      features: [
        'NgModel & template syntax',
        'Form validation',
        'Template reference variables',
        'Form submission',
        'Error handling'
      ]
    },
    {
      title: 'Custom Pipes',
      description: 'Transform data with built-in and custom pipes for better user experience.',
      icon: '🔧',
      route: '/pipes-demo',
      color: '#e83e8c',
      features: [
        'Text transformations',
        'Array manipulations',
        'Date formatting',
        'Custom pipe creation',
        'Pure vs Impure pipes'
      ]
    },
    {
      title: 'Custom Directives',
      description: 'Extend HTML with custom attribute and structural directives.',
      icon: '⚡',
      route: '/directives-demo',
      color: '#20c997',
      features: [
        'Attribute directives',
        'Structural directives',
        'Host listeners',
        'Element manipulation',
        'Template refs'
      ]
    },
    {
      title: 'Angular Signals',
      description: 'Explore the new reactive primitives for state management in Angular.',
      icon: '📡',
      route: '/signals-demo',
      color: '#ffc107',
      features: [
        'Signal creation',
        'Computed signals',
        'Signal effects',
        'Signal updates',
        'State management'
      ]
    },
    {
      title: 'Lifecycle Hooks',
      description: 'Understand component lifecycle and use hooks effectively.',
      icon: '🔄',
      route: '/lifecycle-demo',
      color: '#dc3545',
      features: [
        'OnInit & OnDestroy',
        'Change detection',
        'AfterViewInit',
        'OnChanges hook',
        'Cleanup patterns'
      ]
    },
    {
      title: 'Dependency Injection',
      description: 'Master Angular DI system with services, providers, and injection tokens.',
      icon: '💉',
      route: '/dependency-injection',
      color: '#6f42c1',
      features: [
        'Service creation',
        'Provider configuration',
        'Injection tokens',
        'Hierarchical injectors',
        'Singleton patterns'
      ]
    }
  ];

  constructor(
    private dataService: DataService,
    private localStorageService: LocalStorageService
  ) {}

  ngOnInit(): void {
    // Initialize some demo data if needed
    if (this.dataService.users().length === 0) {
      // Data will be loaded from the service
    }
  }
}