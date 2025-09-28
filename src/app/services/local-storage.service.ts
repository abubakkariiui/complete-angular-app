import { Injectable, signal, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService {
  private _theme = signal<'light' | 'dark'>('light');
  private _preferences = signal<any>({});

  theme = this._theme.asReadonly();
  preferences = this._preferences.asReadonly();

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      this.loadTheme();
      this.loadPreferences();
    }
  }

  // Theme management
  setTheme(theme: 'light' | 'dark'): void {
    this._theme.set(theme);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('theme', theme);
    }
    this.updateBodyClass(theme);
  }

  private loadTheme(): void {
    if (isPlatformBrowser(this.platformId)) {
      const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
      if (savedTheme) {
        this._theme.set(savedTheme);
        this.updateBodyClass(savedTheme);
      }
    }
  }

  private updateBodyClass(theme: 'light' | 'dark'): void {
    if (isPlatformBrowser(this.platformId)) {
      document.body.classList.remove('light-theme', 'dark-theme');
      document.body.classList.add(`${theme}-theme`);
    }
  }

  // Generic storage methods
  setItem<T>(key: string, value: T): void {
    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (error) {
        console.error('Error saving to localStorage:', error);
      }
    }
  }

  getItem<T>(key: string): T | null {
    if (isPlatformBrowser(this.platformId)) {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
      } catch (error) {
        console.error('Error reading from localStorage:', error);
        return null;
      }
    }
    return null;
  }

  removeItem(key: string): void {
    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.removeItem(key);
      } catch (error) {
        console.error('Error removing from localStorage:', error);
      }
    }
  }

  clear(): void {
    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.clear();
      } catch (error) {
        console.error('Error clearing localStorage:', error);
      }
    }
    this._theme.set('light');
    this._preferences.set({});
  }

  // Preferences management
  setPreference(key: string, value: any): void {
    const currentPrefs = this._preferences();
    const updatedPrefs = { ...currentPrefs, [key]: value };
    this._preferences.set(updatedPrefs);
    this.setItem('preferences', updatedPrefs);
  }

  private loadPreferences(): void {
    const prefs = this.getItem('preferences') || {};
    this._preferences.set(prefs);
  }

  // Get all stored keys
  getAllKeys(): string[] {
    if (isPlatformBrowser(this.platformId)) {
      const keys: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key) keys.push(key);
      }
      return keys;
    }
    return [];
  }
}