import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CUSTOM_DIRECTIVES } from '../../directives/custom-directives';

@Component({
  selector: 'app-directives-demo',
  standalone: true,
  imports: [CommonModule, FormsModule, ...CUSTOM_DIRECTIVES],
  template: `
    <div class="directives-container">
      <h2>Custom Directives Demonstration</h2>

      <!-- Highlight Directive -->
      <section class="demo-section">
        <h3>Highlight Directive</h3>
        
        <div class="highlight-demos">
          <div class="demo-item">
            <h4>Hover to Highlight</h4>
            <div class="highlight-boxes">
              <div 
                appHighlight="#ffeb3b" 
                [highlightOnHover]="true"
                class="highlight-box"
              >
                Hover over me! (Yellow)
              </div>
              <div 
                appHighlight="#f8bbd9" 
                [highlightOnHover]="true"
                class="highlight-box"
              >
                Hover over me! (Pink)
              </div>
              <div 
                appHighlight="#b8e6b8" 
                [highlightOnHover]="true"
                class="highlight-box"
              >
                Hover over me! (Green)
              </div>
            </div>
          </div>

          <div class="demo-item">
            <h4>Always Highlighted</h4>
            <div class="highlight-boxes">
              <div 
                appHighlight="#e1f5fe" 
                [highlightOnHover]="false"
                class="highlight-box"
              >
                Always highlighted (Blue)
              </div>
              <div 
                appHighlight="#fff3e0" 
                [highlightOnHover]="false"
                class="highlight-box"
              >
                Always highlighted (Orange)
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Click Outside Directive -->
      <section class="demo-section">
        <h3>Click Outside Directive</h3>
        
        <div class="click-outside-demo">
          <div 
            appClickOutside 
            (clickOutside)="onClickOutside($event)"
            class="click-outside-box"
            [class.active]="isBoxActive()"
          >
            <h4>Click Outside Detection</h4>
            <p>Click inside this box to activate it, then click outside to deactivate.</p>
            <button (click)="toggleBox()">
              {{ isBoxActive() ? 'Deactivate' : 'Activate' }} Box
            </button>
            <p class="status">
              Status: {{ isBoxActive() ? 'Active' : 'Inactive' }}
            </p>
            <p class="click-count">
              Outside clicks detected: {{ outsideClickCount() }}
            </p>
          </div>
        </div>
      </section>

      <!-- Drag and Drop Directive -->
      <section class="demo-section">
        <h3>Drag and Drop Directive</h3>
        
        <div class="drag-drop-demo">
          <div 
            appDragDrop 
            (fileDropped)="onFileDropped($event)"
            (dragOver)="onDragOver($event)"
            class="drop-zone"
            [class.drag-over]="isDragOver()"
          >
            <div class="drop-zone-content">
              <i class="upload-icon">📁</i>
              <h4>Drag and Drop Files Here</h4>
              <p>Drop files here or click to select</p>
              <input 
                type="file" 
                multiple 
                (change)="onFileSelect($event)"
                class="file-input"
                id="fileInput"
              >
              <label for="fileInput" class="file-label">Choose Files</label>
            </div>
          </div>

          @if (droppedFiles().length > 0) {
            <div class="dropped-files">
              <h4>Dropped Files:</h4>
              <div class="file-list">
                @for (file of droppedFiles(); track file.name) {
                  <div class="file-item">
                    <span class="file-icon">📄</span>
                    <div class="file-info">
                      <div class="file-name">{{ file.name }}</div>
                      <div class="file-size">{{ formatFileSize(file.size) }}</div>
                    </div>
                  </div>
                }
              </div>
            </div>
          }
        </div>
      </section>

      <!-- Tooltip Directive -->
      <section class="demo-section">
        <h3>Tooltip Directive</h3>
        
        <div class="tooltip-demos">
          <div class="tooltip-grid">
            <button 
              appTooltip="This is a top tooltip" 
              tooltipPosition="top"
              [tooltipDelay]="500"
              class="tooltip-btn"
            >
              Top Tooltip
            </button>
            
            <button 
              appTooltip="This is a bottom tooltip" 
              tooltipPosition="bottom"
              [tooltipDelay]="300"
              class="tooltip-btn"
            >
              Bottom Tooltip
            </button>
            
            <button 
              appTooltip="This is a left tooltip" 
              tooltipPosition="left"
              [tooltipDelay]="200"
              class="tooltip-btn"
            >
              Left Tooltip
            </button>
            
            <button 
              appTooltip="This is a right tooltip" 
              tooltipPosition="right"
              [tooltipDelay]="100"
              class="tooltip-btn"
            >
              Right Tooltip
            </button>
          </div>

          <div class="custom-tooltips">
            <span 
              appTooltip="Hover over this text to see a detailed tooltip with more information"
              tooltipPosition="top"
              class="tooltip-text"
            >
              Text with long tooltip
            </span>
            
            <div 
              appTooltip="This is a div element with a tooltip"
              tooltipPosition="bottom"
              class="tooltip-div"
            >
              Div with tooltip
            </div>
          </div>
        </div>
      </section>

      <!-- Auto Focus Directive -->
      <section class="demo-section">
        <h3>Auto Focus Directive</h3>
        
        <div class="auto-focus-demo">
          <div class="focus-controls">
            <button (click)="showFocusInputs = !showFocusInputs">
              {{ showFocusInputs ? 'Hide' : 'Show' }} Auto Focus Inputs
            </button>
          </div>

          @if (showFocusInputs) {
            <div class="focus-inputs">
              <div class="input-group">
                <label>Immediate Focus:</label>
                              <input 
                type="text" 
                [appAutoFocus]="true"
                [autoFocusDelay]="0"
                placeholder="This input gets immediate focus"
              >
              </div>

              <div class="input-group">
                <label>Delayed Focus (1s):</label>
                              <input 
                type="text" 
                [appAutoFocus]="true"
                [autoFocusDelay]="1000"
                placeholder="This input gets focus after 1 second"
              >
              </div>

              <div class="input-group">
                <label>No Auto Focus:</label>
                <input 
                  type="text" 
                  [appAutoFocus]="false"
                  placeholder="This input doesn't get auto focus"
                >
              </div>
            </div>
          }
        </div>
      </section>

      <!-- Structural Directives -->
      <section class="demo-section">
        <h3>Structural Directives</h3>
        
        <!-- Unless Directive -->
        <div class="structural-demo">
          <h4>Unless Directive</h4>
          <div class="controls">
            <label class="checkbox-label">
              <input type="checkbox" [(ngModel)]="showUnlessContent">
              Show content (when checked, content is hidden due to *appUnless)
            </label>
          </div>
          
          <div class="unless-content">
            <div *appUnless="showUnlessContent" class="conditional-content">
              <p>This content is shown when the checkbox is NOT checked (using *appUnless directive)</p>
            </div>
          </div>
        </div>

        <!-- Repeat Directive -->
        <div class="structural-demo">
          <h4>Repeat Directive</h4>
          <div class="controls">
            <label>Repeat Count:</label>
            <input type="number" [(ngModel)]="repeatCount" min="0" max="10">
          </div>
          
          <div class="repeat-content">
            <div *appRepeat="repeatCount; let i = index; let isFirst = first; let isLast = last; let isEven = even" 
                 class="repeat-item"
                 [class.first]="isFirst"
                 [class.last]="isLast"
                 [class.even]="isEven">
              Item {{ i + 1 }}
              @if (isFirst) { <span class="badge">First</span> }
              @if (isLast) { <span class="badge">Last</span> }
              @if (isEven) { <span class="badge">Even</span> }
            </div>
          </div>
        </div>

        <!-- Delay Directive -->
        <div class="structural-demo">
          <h4>Delay Directive</h4>
          <div class="controls">
            <button (click)="triggerDelayedContent()">
              Trigger Delayed Content (2 seconds)
            </button>
          </div>
          
          @if (showDelayTrigger) {
            <div class="delay-content">
              <div *appDelay="2000" class="delayed-content">
                <p>This content appeared after a 2-second delay!</p>
                <small>Triggered at: {{ delayTriggerTime | date:'medium' }}</small>
              </div>
            </div>
          }
        </div>

        <!-- Intersection Directive -->
        <div class="structural-demo">
          <h4>Intersection Directive</h4>
          <div class="intersection-demo">
            <p>Scroll down to see the intersection directive in action:</p>
            
            <div class="spacer"></div>
            
            <div class="intersection-trigger"
                 *appIntersection="0.5"
                 (intersecting)="onIntersection($event)">
              <div class="intersection-content">
                <h5>🎉 Intersection Detected!</h5>
                <p>This content only appears when it's 50% visible in the viewport.</p>
                <p>Intersection count: {{ intersectionCount() }}</p>
              </div>
            </div>
            
            <div class="spacer"></div>
          </div>
        </div>
      </section>

      <!-- Lazy Load Images -->
      <section class="demo-section">
        <h3>Lazy Load Directive</h3>
        
        <div class="lazy-load-demo">
          <p>Scroll down to lazy load images:</p>
          
          <div class="image-grid">
            @for (imageUrl of lazyImages; track imageUrl; let i = $index) {
              <div class="image-container">
                <img 
                  [appLazyLoad]="imageUrl"
                  (imageLoaded)="onImageLoaded(i, $event)"
                  alt="Lazy loaded image"
                  class="lazy-image"
                  src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200'%3E%3Crect width='100%25' height='100%25' fill='%23ddd'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23999'%3ELoading...%3C/text%3E%3C/svg%3E"
                >
                <div class="image-status">
                  Image {{ i + 1 }}: {{ getImageStatus(i) }}
                </div>
              </div>
            }
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .directives-container {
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

    /* Highlight Directive Styles */
    .highlight-demos {
      display: grid;
      gap: 25px;
    }

    .highlight-boxes {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
    }

    .highlight-box {
      padding: 20px;
      border: 2px solid #dee2e6;
      border-radius: 8px;
      text-align: center;
      cursor: pointer;
      transition: all 0.3s ease;
      background: white;
    }

    .highlight-box:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }

    /* Click Outside Styles */
    .click-outside-box {
      padding: 30px;
      border: 3px solid #dee2e6;
      border-radius: 12px;
      background: white;
      text-align: center;
      transition: all 0.3s ease;
      max-width: 500px;
      margin: 0 auto;
    }

    .click-outside-box.active {
      border-color: #28a745;
      background: #f8fff8;
      box-shadow: 0 0 20px rgba(40, 167, 69, 0.2);
    }

    .click-outside-box h4 {
      margin-top: 0;
      color: #495057;
    }

    .click-outside-box button {
      padding: 10px 20px;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      margin: 10px;
      transition: background 0.3s ease;
    }

    .click-outside-box button:hover {
      background: #0056b3;
    }

    .status {
      font-weight: bold;
      margin: 10px 0;
    }

    .click-count {
      color: #6c757d;
      font-size: 0.9em;
    }

    /* Drag Drop Styles */
    .drop-zone {
      border: 3px dashed #dee2e6;
      border-radius: 12px;
      padding: 40px;
      text-align: center;
      background: white;
      transition: all 0.3s ease;
      cursor: pointer;
    }

    .drop-zone.drag-over {
      border-color: #007bff;
      background: #f8f9ff;
      transform: scale(1.02);
    }

    .drop-zone-content {
      pointer-events: none;
    }

    .upload-icon {
      font-size: 48px;
      margin-bottom: 15px;
      display: block;
    }

    .drop-zone h4 {
      margin: 10px 0;
      color: #495057;
    }

    .drop-zone p {
      color: #6c757d;
      margin-bottom: 20px;
    }

    .file-input {
      display: none;
    }

    .file-label {
      padding: 10px 20px;
      background: #007bff;
      color: white;
      border-radius: 6px;
      cursor: pointer;
      transition: background 0.3s ease;
      pointer-events: all;
    }

    .file-label:hover {
      background: #0056b3;
    }

    .dropped-files {
      margin-top: 20px;
      padding: 20px;
      background: white;
      border-radius: 8px;
      border: 1px solid #dee2e6;
    }

    .file-list {
      display: grid;
      gap: 10px;
    }

    .file-item {
      display: flex;
      align-items: center;
      padding: 10px;
      background: #f8f9fa;
      border-radius: 6px;
      border: 1px solid #e9ecef;
    }

    .file-icon {
      font-size: 24px;
      margin-right: 12px;
    }

    .file-info {
      flex: 1;
    }

    .file-name {
      font-weight: 500;
      color: #495057;
    }

    .file-size {
      font-size: 0.85em;
      color: #6c757d;
    }

    /* Tooltip Styles */
    .tooltip-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 20px;
      margin-bottom: 30px;
    }

    .tooltip-btn {
      padding: 15px 20px;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.3s ease;
      font-size: 14px;
    }

    .tooltip-btn:hover {
      background: #0056b3;
      transform: translateY(-2px);
    }

    .custom-tooltips {
      display: flex;
      gap: 30px;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
    }

    .tooltip-text {
      color: #007bff;
      cursor: help;
      text-decoration: underline dotted;
      font-weight: 500;
    }

    .tooltip-div {
      padding: 15px 20px;
      background: #e3f2fd;
      border: 2px solid #2196f3;
      border-radius: 8px;
      cursor: help;
      transition: all 0.3s ease;
    }

    .tooltip-div:hover {
      background: #bbdefb;
    }

    /* Auto Focus Styles */
    .focus-controls {
      margin-bottom: 20px;
    }

    .focus-controls button {
      padding: 10px 20px;
      background: #28a745;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
    }

    .focus-inputs {
      display: grid;
      gap: 20px;
    }

    .input-group {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .input-group label {
      font-weight: 500;
      color: #495057;
    }

    .input-group input {
      padding: 10px 12px;
      border: 2px solid #dee2e6;
      border-radius: 6px;
      font-size: 14px;
      transition: border-color 0.3s ease;
    }

    .input-group input:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
    }

    /* Structural Directive Styles */
    .structural-demo {
      margin-bottom: 30px;
      padding: 20px;
      background: white;
      border-radius: 8px;
      border: 1px solid #dee2e6;
    }

    .structural-demo h4 {
      margin-top: 0;
      color: #007bff;
    }

    .controls {
      margin-bottom: 20px;
      padding: 15px;
      background: #f8f9fa;
      border-radius: 6px;
    }

    .controls label {
      display: block;
      margin-bottom: 5px;
      font-weight: 500;
    }

    .controls input {
      padding: 8px 12px;
      border: 1px solid #dee2e6;
      border-radius: 4px;
      font-size: 14px;
    }

    .checkbox-label {
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
    }

    .checkbox-label input {
      width: auto;
      margin: 0;
    }

    .conditional-content,
    .delayed-content {
      padding: 20px;
      background: #e3f2fd;
      border: 2px solid #2196f3;
      border-radius: 8px;
      animation: fadeIn 0.5s ease;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .repeat-content {
      display: grid;
      gap: 10px;
    }

    .repeat-item {
      padding: 12px 16px;
      background: #f8f9fa;
      border: 1px solid #dee2e6;
      border-radius: 6px;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .repeat-item.first {
      border-left: 4px solid #28a745;
    }

    .repeat-item.last {
      border-left: 4px solid #dc3545;
    }

    .repeat-item.even {
      background: #e3f2fd;
    }

    .badge {
      padding: 2px 6px;
      background: #007bff;
      color: white;
      border-radius: 12px;
      font-size: 0.75em;
      font-weight: bold;
    }

    .spacer {
      height: 500px;
      background: linear-gradient(to bottom, #f8f9fa, #e9ecef);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #6c757d;
      border-radius: 8px;
      margin: 20px 0;
    }

    .spacer::before {
      content: "Scroll to see intersection detection";
    }

    .intersection-content {
      padding: 30px;
      background: #d4edda;
      border: 3px solid #28a745;
      border-radius: 12px;
      text-align: center;
      animation: bounceIn 0.6s ease;
    }

    @keyframes bounceIn {
      0% { transform: scale(0.3); opacity: 0; }
      50% { transform: scale(1.05); }
      70% { transform: scale(0.9); }
      100% { transform: scale(1); opacity: 1; }
    }

    /* Lazy Load Styles */
    .image-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
      margin-top: 20px;
    }

    .image-container {
      border: 1px solid #dee2e6;
      border-radius: 8px;
      overflow: hidden;
      background: white;
    }

    .lazy-image {
      width: 100%;
      height: 200px;
      object-fit: cover;
      transition: opacity 0.3s ease;
    }

    .lazy-image.loaded {
      opacity: 1;
    }

    .image-status {
      padding: 10px;
      text-align: center;
      font-size: 0.9em;
      color: #6c757d;
      background: #f8f9fa;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .highlight-boxes,
      .tooltip-grid {
        grid-template-columns: 1fr;
      }
      
      .custom-tooltips {
        flex-direction: column;
        gap: 20px;
      }
      
      .image-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class DirectivesDemoComponent {
  // Click outside signals
  private _isBoxActive = signal<boolean>(false);
  private _outsideClickCount = signal<number>(0);

  isBoxActive = this._isBoxActive.asReadonly();
  outsideClickCount = this._outsideClickCount.asReadonly();

  // Drag drop signals
  private _isDragOver = signal<boolean>(false);
  private _droppedFiles = signal<File[]>([]);

  isDragOver = this._isDragOver.asReadonly();
  droppedFiles = this._droppedFiles.asReadonly();

  // Auto focus
  showFocusInputs = false;

  // Structural directives
  showUnlessContent = false;
  repeatCount = 3;
  showDelayTrigger = false;
  delayTriggerTime = new Date();

  // Intersection
  private _intersectionCount = signal<number>(0);
  intersectionCount = this._intersectionCount.asReadonly();

  // Lazy load
  lazyImages = [
    'https://picsum.photos/300/200?random=1',
    'https://picsum.photos/300/200?random=2',
    'https://picsum.photos/300/200?random=3',
    'https://picsum.photos/300/200?random=4',
    'https://picsum.photos/300/200?random=5',
    'https://picsum.photos/300/200?random=6'
  ];

  private _imageLoadStatus = signal<{[key: number]: 'loading' | 'loaded' | 'error'}>({});
  imageLoadStatus = this._imageLoadStatus.asReadonly();

  constructor() {
    // Initialize image load status
    const initialStatus: {[key: number]: 'loading' | 'loaded' | 'error'} = {};
    this.lazyImages.forEach((_, index) => {
      initialStatus[index] = 'loading';
    });
    this._imageLoadStatus.set(initialStatus);
  }

  // Click outside methods
  onClickOutside(event: Event): void {
    this._isBoxActive.set(false);
    this._outsideClickCount.update(count => count + 1);
  }

  toggleBox(): void {
    this._isBoxActive.update(active => !active);
  }

  // Drag drop methods
  onFileDropped(files: FileList): void {
    const fileArray = Array.from(files);
    this._droppedFiles.set(fileArray);
  }

  onDragOver(isDragOver: boolean): void {
    this._isDragOver.set(isDragOver);
  }

  onFileSelect(event: any): void {
    const files = event.target.files;
    if (files && files.length > 0) {
      const fileArray = Array.from(files) as File[];
      this._droppedFiles.set(fileArray);
    }
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  // Delay methods
  triggerDelayedContent(): void {
    this.showDelayTrigger = true;
    this.delayTriggerTime = new Date();
    
    // Reset after some time
    setTimeout(() => {
      this.showDelayTrigger = false;
    }, 5000);
  }

  // Intersection methods
  onIntersection(event: any): void {
    const isIntersecting = event as boolean;
    if (isIntersecting) {
      this._intersectionCount.update(count => count + 1);
    }
  }

  // Lazy load methods
  onImageLoaded(index: number, loaded: boolean): void {
    this._imageLoadStatus.update(status => ({
      ...status,
      [index]: loaded ? 'loaded' : 'error'
    }));
  }

  getImageStatus(index: number): string {
    const status = this._imageLoadStatus()[index] || 'loading';
    switch (status) {
      case 'loading': return 'Loading...';
      case 'loaded': return 'Loaded';
      case 'error': return 'Failed to load';
      default: return 'Unknown';
    }
  }
}