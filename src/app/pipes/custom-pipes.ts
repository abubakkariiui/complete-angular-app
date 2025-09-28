import { Pipe, PipeTransform } from '@angular/core';

// Text transformation pipes
@Pipe({
  name: 'truncate',
  standalone: true
})
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit: number = 50, suffix: string = '...'): string {
    if (!value) return '';
    if (value.length <= limit) return value;
    return value.substring(0, limit) + suffix;
  }
}

@Pipe({
  name: 'highlight',
  standalone: true
})
export class HighlightPipe implements PipeTransform {
  transform(value: string, searchTerm: string): string {
    if (!value || !searchTerm) return value;
    
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    return value.replace(regex, '<mark>$1</mark>');
  }
}

@Pipe({
  name: 'slug',
  standalone: true
})
export class SlugPipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return '';
    
    return value
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  }
}

@Pipe({
  name: 'initials',
  standalone: true
})
export class InitialsPipe implements PipeTransform {
  transform(value: string, maxInitials: number = 2): string {
    if (!value) return '';
    
    const words = value.trim().split(/\s+/);
    const initials = words
      .slice(0, maxInitials)
      .map(word => word.charAt(0).toUpperCase())
      .join('');
    
    return initials;
  }
}

// Array and object pipes
@Pipe({
  name: 'filter',
  standalone: true,
  pure: false // Impure pipe to detect array changes
})
export class FilterPipe implements PipeTransform {
  transform<T>(array: T[], searchTerm: string, property?: keyof T): T[] {
    if (!array || !searchTerm) return array;
    
    searchTerm = searchTerm.toLowerCase();
    
    return array.filter(item => {
      if (property) {
        const value = item[property];
        return value ? String(value).toLowerCase().includes(searchTerm) : false;
      } else {
        return String(item).toLowerCase().includes(searchTerm);
      }
    });
  }
}

@Pipe({
  name: 'sortBy',
  standalone: true,
  pure: false
})
export class SortByPipe implements PipeTransform {
  transform<T>(array: T[], property: keyof T, direction: 'asc' | 'desc' = 'asc'): T[] {
    if (!array || !property) return array;
    
    return array.sort((a, b) => {
      const aValue = a[property];
      const bValue = b[property];
      
      let comparison = 0;
      
      if (aValue > bValue) {
        comparison = 1;
      } else if (aValue < bValue) {
        comparison = -1;
      }
      
      return direction === 'desc' ? comparison * -1 : comparison;
    });
  }
}

@Pipe({
  name: 'groupBy',
  standalone: true,
  pure: false
})
export class GroupByPipe implements PipeTransform {
  transform<T>(array: T[], property: keyof T): { [key: string]: T[] } {
    if (!array || !property) return {};
    
    return array.reduce((groups, item) => {
      const key = String(item[property]);
      if (!groups[key]) {
        groups[key] = [];
      }
      groups[key].push(item);
      return groups;
    }, {} as { [key: string]: T[] });
  }
}

// Date and time pipes
@Pipe({
  name: 'timeAgo',
  standalone: true
})
export class TimeAgoPipe implements PipeTransform {
  transform(value: Date | string | number): string {
    if (!value) return '';
    
    const date = new Date(value);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    const intervals = [
      { label: 'year', seconds: 31536000 },
      { label: 'month', seconds: 2592000 },
      { label: 'day', seconds: 86400 },
      { label: 'hour', seconds: 3600 },
      { label: 'minute', seconds: 60 },
      { label: 'second', seconds: 1 }
    ];
    
    for (const interval of intervals) {
      const count = Math.floor(diffInSeconds / interval.seconds);
      if (count >= 1) {
        return `${count} ${interval.label}${count > 1 ? 's' : ''} ago`;
      }
    }
    
    return 'just now';
  }
}

@Pipe({
  name: 'duration',
  standalone: true
})
export class DurationPipe implements PipeTransform {
  transform(seconds: number): string {
    if (!seconds && seconds !== 0) return '';
    
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;
    
    if (hours > 0) {
      return `${hours}h ${minutes}m ${remainingSeconds}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${remainingSeconds}s`;
    } else {
      return `${remainingSeconds}s`;
    }
  }
}

// Utility pipes
@Pipe({
  name: 'safeHtml',
  standalone: true
})
export class SafeHtmlPipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return '';
    
    // Basic HTML sanitization (in real app, use DomSanitizer)
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;');
  }
}

@Pipe({
  name: 'fileSize',
  standalone: true
})
export class FileSizePipe implements PipeTransform {
  transform(bytes: number): string {
    if (!bytes && bytes !== 0) return '';
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }
}

@Pipe({
  name: 'reverse',
  standalone: true,
  pure: false
})
export class ReversePipe implements PipeTransform {
  transform<T>(array: T[]): T[] {
    if (!array) return array;
    return [...array].reverse();
  }
}

@Pipe({
  name: 'chunk',
  standalone: true,
  pure: false
})
export class ChunkPipe implements PipeTransform {
  transform<T>(array: T[], size: number): T[][] {
    if (!array || !size || size <= 0) return [];
    
    const chunks: T[][] = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  }
}

// Math pipes
@Pipe({
  name: 'math',
  standalone: true
})
export class MathPipe implements PipeTransform {
  transform(value: number, operation: 'round' | 'floor' | 'ceil' | 'abs' | 'sqrt', precision?: number): number {
    if (!value && value !== 0) return 0;
    
    let result: number;
    
    switch (operation) {
      case 'round':
        result = Math.round(value);
        break;
      case 'floor':
        result = Math.floor(value);
        break;
      case 'ceil':
        result = Math.ceil(value);
        break;
      case 'abs':
        result = Math.abs(value);
        break;
      case 'sqrt':
        result = Math.sqrt(value);
        break;
      default:
        result = value;
    }
    
    if (precision !== undefined && precision >= 0) {
      result = Number(result.toFixed(precision));
    }
    
    return result;
  }
}

@Pipe({
  name: 'percentage',
  standalone: true
})
export class PercentagePipe implements PipeTransform {
  transform(value: number, total: number, precision: number = 1): string {
    if (!value && value !== 0 || !total) return '0%';
    
    const percentage = (value / total) * 100;
    return percentage.toFixed(precision) + '%';
  }
}

// Conditional pipes
@Pipe({
  name: 'default',
  standalone: true
})
export class DefaultPipe implements PipeTransform {
  transform(value: any, defaultValue: any): any {
    return value != null && value !== '' ? value : defaultValue;
  }
}

@Pipe({
  name: 'pluralize',
  standalone: true
})
export class PluralizePipe implements PipeTransform {
  transform(count: number, singular: string, plural?: string): string {
    if (count === 1) {
      return `${count} ${singular}`;
    } else {
      const pluralForm = plural || singular + 's';
      return `${count} ${pluralForm}`;
    }
  }
}

// Export all pipes for easy importing
export const CUSTOM_PIPES = [
  TruncatePipe,
  HighlightPipe,
  SlugPipe,
  InitialsPipe,
  FilterPipe,
  SortByPipe,
  GroupByPipe,
  TimeAgoPipe,
  DurationPipe,
  SafeHtmlPipe,
  FileSizePipe,
  ReversePipe,
  ChunkPipe,
  MathPipe,
  PercentagePipe,
  DefaultPipe,
  PluralizePipe
];