import { Component, signal, computed, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { LocalStorageService } from './services/local-storage.service';
import { NotificationService } from './services/notification.service';
import { LoadingService } from './services/loading.service';

interface NavItem {
  path: string;
  label: string;
  icon: string;
  description: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'complete-angular-app';
  
  private _isSidebarOpen = signal<boolean>(false);
  private _currentRoute = signal<string>('');

  isSidebarOpen = this._isSidebarOpen.asReadonly();
  currentRoute = this._currentRoute.asReadonly();

  // Computed properties
  currentPageTitle = computed(() => {
    const route = this._currentRoute();
    const navItem = this.navItems.find(item => item.path === route);
    return navItem ? navItem.label : 'Complete Angular App';
  });

  navItems: NavItem[] = [
    {
      path: '/dashboard',
      label: 'Dashboard',
      icon: '🏠',
      description: 'Overview of all features'
    },
    {
      path: '/parent-child',
      label: 'Parent-Child Communication',
      icon: '↔️',
      description: 'Input/Output, Signals & Component Communication'
    },
    {
      path: '/rxjs-demo',
      label: 'RxJS & Observables',
      icon: '🔄',
      description: 'Reactive Programming with RxJS Operators'
    },
    {
      path: '/reactive-forms',
      label: 'Reactive Forms',
      icon: '📝',
      description: 'Form Arrays, Validation & Dynamic Forms'
    },
    {
      path: '/template-forms',
      label: 'Template-Driven Forms',
      icon: '📋',
      description: 'Two-way Binding & Template Forms'
    },
    {
      path: '/pipes-demo',
      label: 'Custom Pipes',
      icon: '🔧',
      description: 'Text, Array & Utility Transformations'
    },
    {
      path: '/directives-demo',
      label: 'Custom Directives',
      icon: '⚡',
      description: 'Attribute & Structural Directives'
    },
    {
      path: '/signals-demo',
      label: 'Angular Signals',
      icon: '📡',
      description: 'Reactive State Management with Signals'
    },
    {
      path: '/lifecycle-demo',
      label: 'Lifecycle Hooks',
      icon: '🔄',
      description: 'Component Lifecycle Management'
    },
    {
      path: '/dependency-injection',
      label: 'Dependency Injection',
      icon: '💉',
      description: 'Services, Providers & DI Patterns'
    }
  ];

  constructor(
    private router: Router,
    public localStorageService: LocalStorageService,
    public notificationService: NotificationService,
    public loadingService: LoadingService
  ) {}

  ngOnInit(): void {
    // Track current route
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this._currentRoute.set(event.url);
      });

    // Set initial route
    this._currentRoute.set(this.router.url);
  }

  toggleSidebar(): void {
    this._isSidebarOpen.update(isOpen => !isOpen);
  }

  closeSidebar(): void {
    this._isSidebarOpen.set(false);
  }

  toggleTheme(): void {
    const newTheme = this.localStorageService.theme() === 'light' ? 'dark' : 'light';
    this.localStorageService.setTheme(newTheme);
    this.notificationService.success(`Switched to ${newTheme} theme`);
  }

  closeNotification(id: string): void {
    this.notificationService.remove(id);
  }
}
