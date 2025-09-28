import { 
  Directive, 
  ElementRef, 
  HostListener, 
  Input, 
  Renderer2, 
  OnInit, 
  OnDestroy,
  TemplateRef,
  ViewContainerRef,
  Output,
  EventEmitter,
  inject
} from '@angular/core';
import { fromEvent, Subject, debounceTime, takeUntil } from 'rxjs';

// Attribute Directives

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective implements OnInit {
  @Input() appHighlight: string = '#ffeb3b';
  @Input() highlightOnHover: boolean = true;

  private originalColor: string = '';

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnInit(): void {
    this.originalColor = this.el.nativeElement.style.backgroundColor || 'transparent';
    if (!this.highlightOnHover) {
      this.highlight(this.appHighlight);
    }
  }

  @HostListener('mouseenter') onMouseEnter(): void {
    if (this.highlightOnHover) {
      this.highlight(this.appHighlight);
    }
  }

  @HostListener('mouseleave') onMouseLeave(): void {
    if (this.highlightOnHover) {
      this.highlight(this.originalColor);
    }
  }

  private highlight(color: string): void {
    this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', color);
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'background-color 0.3s ease');
  }
}

@Directive({
  selector: '[appClickOutside]',
  standalone: true
})
export class ClickOutsideDirective implements OnInit, OnDestroy {
  @Output() clickOutside = new EventEmitter<Event>();

  private destroy$ = new Subject<void>();

  constructor(private elementRef: ElementRef) {}

  ngOnInit(): void {
    fromEvent(document, 'click')
      .pipe(
        debounceTime(10),
        takeUntil(this.destroy$)
      )
      .subscribe((event: Event) => {
        if (!this.elementRef.nativeElement.contains(event.target)) {
          this.clickOutside.emit(event);
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

@Directive({
  selector: '[appLazyLoad]',
  standalone: true
})
export class LazyLoadDirective implements OnInit, OnDestroy {
  @Input() appLazyLoad: string = '';
  @Output() imageLoaded = new EventEmitter<boolean>();

  private observer?: IntersectionObserver;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnInit(): void {
    this.createIntersectionObserver();
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  private createIntersectionObserver(): void {
    const options = {
      rootMargin: '50px'
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.loadImage();
          this.observer?.unobserve(this.el.nativeElement);
        }
      });
    }, options);

    this.observer.observe(this.el.nativeElement);
  }

  private loadImage(): void {
    const img = new Image();
    img.onload = () => {
      this.renderer.setProperty(this.el.nativeElement, 'src', this.appLazyLoad);
      this.renderer.addClass(this.el.nativeElement, 'loaded');
      this.imageLoaded.emit(true);
    };
    img.onerror = () => {
      this.imageLoaded.emit(false);
    };
    img.src = this.appLazyLoad;
  }
}

@Directive({
  selector: '[appDragDrop]',
  standalone: true
})
export class DragDropDirective {
  @Output() fileDropped = new EventEmitter<FileList>();
  @Output() dragOver = new EventEmitter<boolean>();

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  @HostListener('dragover', ['$event'])
  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.renderer.addClass(this.el.nativeElement, 'drag-over');
    this.dragOver.emit(true);
  }

  @HostListener('dragleave', ['$event'])
  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.renderer.removeClass(this.el.nativeElement, 'drag-over');
    this.dragOver.emit(false);
  }

  @HostListener('drop', ['$event'])
  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.renderer.removeClass(this.el.nativeElement, 'drag-over');
    this.dragOver.emit(false);

    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      this.fileDropped.emit(files);
    }
  }
}

@Directive({
  selector: '[appTooltip]',
  standalone: true
})
export class TooltipDirective implements OnInit, OnDestroy {
  @Input() appTooltip: string = '';
  @Input() tooltipPosition: 'top' | 'bottom' | 'left' | 'right' = 'top';
  @Input() tooltipDelay: number = 500;

  private tooltipElement?: HTMLElement;
  private showTimeout?: any;
  private hideTimeout?: any;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnInit(): void {
    this.renderer.setStyle(this.el.nativeElement, 'position', 'relative');
  }

  ngOnDestroy(): void {
    this.removeTooltip();
    this.clearTimeouts();
  }

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.clearTimeouts();
    this.showTimeout = setTimeout(() => {
      this.showTooltip();
    }, this.tooltipDelay);
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.clearTimeouts();
    this.hideTimeout = setTimeout(() => {
      this.removeTooltip();
    }, 100);
  }

  private showTooltip(): void {
    if (this.tooltipElement || !this.appTooltip) return;

    this.tooltipElement = this.renderer.createElement('div');
    this.renderer.addClass(this.tooltipElement, 'tooltip');
    this.renderer.addClass(this.tooltipElement, `tooltip-${this.tooltipPosition}`);
    
    const textNode = this.renderer.createText(this.appTooltip);
    this.renderer.appendChild(this.tooltipElement, textNode);
    
    this.renderer.appendChild(this.el.nativeElement, this.tooltipElement);
    
    // Add styles
    this.renderer.setStyle(this.tooltipElement, 'position', 'absolute');
    this.renderer.setStyle(this.tooltipElement, 'background', '#333');
    this.renderer.setStyle(this.tooltipElement, 'color', '#fff');
    this.renderer.setStyle(this.tooltipElement, 'padding', '5px 10px');
    this.renderer.setStyle(this.tooltipElement, 'border-radius', '4px');
    this.renderer.setStyle(this.tooltipElement, 'font-size', '12px');
    this.renderer.setStyle(this.tooltipElement, 'white-space', 'nowrap');
    this.renderer.setStyle(this.tooltipElement, 'z-index', '1000');
    this.renderer.setStyle(this.tooltipElement, 'opacity', '0');
    this.renderer.setStyle(this.tooltipElement, 'transition', 'opacity 0.3s ease');
    
    this.positionTooltip();
    
    // Animate in
    setTimeout(() => {
      if (this.tooltipElement) {
        this.renderer.setStyle(this.tooltipElement, 'opacity', '1');
      }
    }, 10);
  }

  private positionTooltip(): void {
    if (!this.tooltipElement) return;

    const rect = this.el.nativeElement.getBoundingClientRect();
    const tooltipRect = this.tooltipElement.getBoundingClientRect();

    switch (this.tooltipPosition) {
      case 'top':
        this.renderer.setStyle(this.tooltipElement, 'bottom', '100%');
        this.renderer.setStyle(this.tooltipElement, 'left', '50%');
        this.renderer.setStyle(this.tooltipElement, 'transform', 'translateX(-50%)');
        this.renderer.setStyle(this.tooltipElement, 'margin-bottom', '5px');
        break;
      case 'bottom':
        this.renderer.setStyle(this.tooltipElement, 'top', '100%');
        this.renderer.setStyle(this.tooltipElement, 'left', '50%');
        this.renderer.setStyle(this.tooltipElement, 'transform', 'translateX(-50%)');
        this.renderer.setStyle(this.tooltipElement, 'margin-top', '5px');
        break;
      case 'left':
        this.renderer.setStyle(this.tooltipElement, 'right', '100%');
        this.renderer.setStyle(this.tooltipElement, 'top', '50%');
        this.renderer.setStyle(this.tooltipElement, 'transform', 'translateY(-50%)');
        this.renderer.setStyle(this.tooltipElement, 'margin-right', '5px');
        break;
      case 'right':
        this.renderer.setStyle(this.tooltipElement, 'left', '100%');
        this.renderer.setStyle(this.tooltipElement, 'top', '50%');
        this.renderer.setStyle(this.tooltipElement, 'transform', 'translateY(-50%)');
        this.renderer.setStyle(this.tooltipElement, 'margin-left', '5px');
        break;
    }
  }

  private removeTooltip(): void {
    if (this.tooltipElement) {
      this.renderer.removeChild(this.el.nativeElement, this.tooltipElement);
      this.tooltipElement = undefined;
    }
  }

  private clearTimeouts(): void {
    if (this.showTimeout) {
      clearTimeout(this.showTimeout);
      this.showTimeout = undefined;
    }
    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
      this.hideTimeout = undefined;
    }
  }
}

@Directive({
  selector: '[appAutoFocus]',
  standalone: true
})
export class AutoFocusDirective implements OnInit {
  @Input() appAutoFocus: boolean = true;
  @Input() autoFocusDelay: number = 0;

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    if (this.appAutoFocus) {
      setTimeout(() => {
        this.el.nativeElement.focus();
      }, this.autoFocusDelay);
    }
  }
}

// Structural Directives

@Directive({
  selector: '[appUnless]',
  standalone: true
})
export class UnlessDirective {
  private hasView = false;

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef
  ) {}

  @Input() set appUnless(condition: boolean) {
    if (!condition && !this.hasView) {
      this.viewContainer.createEmbeddedView(this.templateRef);
      this.hasView = true;
    } else if (condition && this.hasView) {
      this.viewContainer.clear();
      this.hasView = false;
    }
  }
}

@Directive({
  selector: '[appRepeat]',
  standalone: true
})
export class RepeatDirective implements OnInit {
  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef
  ) {}

  @Input() set appRepeat(count: number) {
    this.viewContainer.clear();
    for (let i = 0; i < count; i++) {
      this.viewContainer.createEmbeddedView(this.templateRef, {
        $implicit: i,
        index: i,
        first: i === 0,
        last: i === count - 1,
        even: i % 2 === 0,
        odd: i % 2 === 1
      });
    }
  }

  ngOnInit(): void {}
}

@Directive({
  selector: '[appDelay]',
  standalone: true
})
export class DelayDirective implements OnInit {
  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef
  ) {}

  @Input() set appDelay(delay: number) {
    setTimeout(() => {
      this.viewContainer.createEmbeddedView(this.templateRef);
    }, delay);
  }

  ngOnInit(): void {}
}

@Directive({
  selector: '[appIntersection]',
  standalone: true
})
export class IntersectionDirective implements OnInit, OnDestroy {
  @Output() intersecting = new EventEmitter<boolean>();
  @Input() intersectionThreshold: number = 0.1;
  @Input() intersectionRoot: Element | null = null;
  @Input() intersectionRootMargin: string = '0px';

  private observer?: IntersectionObserver;
  private hasView = false;

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    private el: ElementRef
  ) {}

  ngOnInit(): void {
    this.createIntersectionObserver();
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  private createIntersectionObserver(): void {
    const options = {
      root: this.intersectionRoot,
      rootMargin: this.intersectionRootMargin,
      threshold: this.intersectionThreshold
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const isIntersecting = entry.isIntersecting;
        this.intersecting.emit(isIntersecting);

        if (isIntersecting && !this.hasView) {
          this.viewContainer.createEmbeddedView(this.templateRef);
          this.hasView = true;
        } else if (!isIntersecting && this.hasView) {
          this.viewContainer.clear();
          this.hasView = false;
        }
      });
    }, options);

    // Create a placeholder element to observe
    const placeholder = document.createElement('div');
    placeholder.style.height = '1px';
    this.el.nativeElement.parentNode.insertBefore(placeholder, this.el.nativeElement);
    this.observer.observe(placeholder);
  }
}

// Export all directives for easy importing
export const CUSTOM_DIRECTIVES = [
  HighlightDirective,
  ClickOutsideDirective,
  LazyLoadDirective,
  DragDropDirective,
  TooltipDirective,
  AutoFocusDirective,
  UnlessDirective,
  RepeatDirective,
  DelayDirective,
  IntersectionDirective
];