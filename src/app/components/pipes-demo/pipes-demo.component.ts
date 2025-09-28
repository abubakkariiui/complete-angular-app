import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CUSTOM_PIPES } from '../../pipes/custom-pipes';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  joinDate: Date;
  isActive: boolean;
  score: number;
}

interface FileInfo {
  name: string;
  size: number;
  type: string;
  lastModified: Date;
}

@Component({
  selector: 'app-pipes-demo',
  standalone: true,
  imports: [CommonModule, FormsModule, ...CUSTOM_PIPES],
  template: `
    <div class="pipes-container">
      <h2>Custom Pipes Demonstration</h2>

      <!-- Text Transformation Pipes -->
      <section class="demo-section">
        <h3>Text Transformation Pipes</h3>
        
        <div class="pipe-demo">
          <h4>Truncate Pipe</h4>
          <div class="input-group">
            <label>Original Text:</label>
            <textarea [(ngModel)]="sampleText" rows="3"></textarea>
          </div>
          <div class="output-group">
            <p><strong>Truncated (30 chars):</strong> {{ sampleText | truncate:30 }}</p>
            <p><strong>Truncated (50 chars, custom suffix):</strong> {{ sampleText | truncate:50:' [more...]' }}</p>
          </div>
        </div>

        <div class="pipe-demo">
          <h4>Highlight Pipe</h4>
          <div class="input-group">
            <label>Search Term:</label>
            <input type="text" [(ngModel)]="searchTerm" placeholder="Enter search term">
          </div>
          <div class="output-group">
            <p><strong>Highlighted Text:</strong></p>
            <div [innerHTML]="highlightText | highlight:searchTerm"></div>
          </div>
        </div>

        <div class="pipe-demo">
          <h4>Slug & Initials Pipes</h4>
          <div class="input-group">
            <label>Name:</label>
            <input type="text" [(ngModel)]="personName" placeholder="Enter full name">
          </div>
          <div class="output-group">
            <p><strong>Slug:</strong> {{ personName | slug }}</p>
            <p><strong>Initials (2):</strong> {{ personName | initials }}</p>
            <p><strong>Initials (3):</strong> {{ personName | initials:3 }}</p>
          </div>
        </div>
      </section>

      <!-- Array Manipulation Pipes -->
      <section class="demo-section">
        <h3>Array Manipulation Pipes</h3>
        
        <div class="controls">
          <div class="control-group">
            <label>Filter Users:</label>
            <input type="text" [(ngModel)]="userFilter" placeholder="Filter by name">
          </div>
          <div class="control-group">
            <label>Sort By:</label>
            <select [(ngModel)]="sortProperty">
              <option value="name">Name</option>
              <option value="role">Role</option>
              <option value="score">Score</option>
              <option value="joinDate">Join Date</option>
            </select>
          </div>
          <div class="control-group">
            <label>Direction:</label>
            <select [(ngModel)]="sortDirection">
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>
        </div>

        <div class="user-grid">
          @for (user of users | filter:userFilter:'name' | sortBy:sortProperty:sortDirection; track user.id) {
            <div class="user-card" [class]="user.isActive ? 'active' : 'inactive'">
              <div class="user-avatar">{{ user.name | initials }}</div>
              <div class="user-info">
                <h4>{{ user.name }}</h4>
                <p>{{ user.role | titlecase }}</p>
                <p>Score: {{ user.score | number:'1.1-1' }}</p>
                <p>Joined: {{ user.joinDate | timeAgo }}</p>
                <p>Status: {{ user.isActive ? 'Active' : 'Inactive' }}</p>
              </div>
            </div>
          }
        </div>

        <div class="grouping-demo">
          <h4>Group By Role</h4>
          @for (group of users | groupBy:'role' | keyvalue; track group.key) {
            <div class="role-group">
              <h5>{{ group.key | titlecase }} ({{ group.value.length | pluralize:'user' }})</h5>
              <div class="grouped-users">
                @for (user of group.value; track user.id) {
                  <span class="user-tag">{{ user.name }}</span>
                }
              </div>
            </div>
          }
        </div>
      </section>

      <!-- Date and Time Pipes -->
      <section class="demo-section">
        <h3>Date and Time Pipes</h3>
        
        <div class="time-demos">
          <div class="time-demo">
            <h4>Time Ago Examples</h4>
            <ul>
              <li>Now: {{ currentTime | timeAgo }}</li>
              <li>1 hour ago: {{ oneHourAgo | timeAgo }}</li>
              <li>Yesterday: {{ yesterday | timeAgo }}</li>
              <li>Last week: {{ lastWeek | timeAgo }}</li>
              <li>Last month: {{ lastMonth | timeAgo }}</li>
            </ul>
          </div>

          <div class="time-demo">
            <h4>Duration Examples</h4>
            <div class="input-group">
              <label>Seconds:</label>
              <input type="number" [(ngModel)]="durationSeconds" min="0">
            </div>
            <p><strong>Formatted Duration:</strong> {{ durationSeconds | duration }}</p>
          </div>
        </div>
      </section>

      <!-- File Size and Math Pipes -->
      <section class="demo-section">
        <h3>Utility Pipes</h3>
        
        <div class="utility-demos">
          <div class="file-demo">
            <h4>File Size Examples</h4>
            <div class="file-list">
              @for (file of sampleFiles; track file.name) {
                <div class="file-item">
                  <span class="file-icon">📄</span>
                  <div class="file-info">
                    <div class="file-name">{{ file.name | truncate:25 }}</div>
                    <div class="file-details">
                      {{ file.size | fileSize }} • {{ file.type | uppercase }} • {{ file.lastModified | timeAgo }}
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>

          <div class="math-demo">
            <h4>Math Operations</h4>
            <div class="input-group">
              <label>Number:</label>
              <input type="number" [(ngModel)]="mathNumber" step="0.1">
            </div>
            <div class="math-results">
              <p><strong>Round:</strong> {{ mathNumber | math:'round' }}</p>
              <p><strong>Floor:</strong> {{ mathNumber | math:'floor' }}</p>
              <p><strong>Ceil:</strong> {{ mathNumber | math:'ceil' }}</p>
              <p><strong>Absolute:</strong> {{ mathNumber | math:'abs' }}</p>
              <p><strong>Square Root:</strong> {{ mathNumber | math:'sqrt':2 }}</p>
            </div>
          </div>

          <div class="percentage-demo">
            <h4>Percentage Calculator</h4>
            <div class="calc-inputs">
              <div class="input-group">
                <label>Value:</label>
                <input type="number" [(ngModel)]="percentageValue" min="0">
              </div>
              <div class="input-group">
                <label>Total:</label>
                <input type="number" [(ngModel)]="percentageTotal" min="1">
              </div>
            </div>
            <p><strong>Percentage:</strong> {{ percentageValue | percentage:percentageTotal:2 }}</p>
            
            <div class="progress-bar">
              <div class="progress" [style.width]="(percentageValue | percentage:percentageTotal:0)"></div>
            </div>
          </div>
        </div>
      </section>

      <!-- Array Utility Pipes -->
      <section class="demo-section">
        <h3>Array Utility Pipes</h3>
        
        <div class="array-demos">
          <div class="reverse-demo">
            <h4>Reverse Array</h4>
            <p><strong>Original:</strong> {{ numbers.join(', ') }}</p>
            <p><strong>Reversed:</strong> {{ (numbers | reverse).join(', ') }}</p>
          </div>

          <div class="chunk-demo">
            <h4>Chunk Array</h4>
            <div class="input-group">
              <label>Chunk Size:</label>
              <input type="number" [(ngModel)]="chunkSize" min="1" max="10">
            </div>
            <div class="chunks">
              @for (chunk of numbers | chunk:chunkSize; track $index; let i = $index) {
                <div class="chunk">
                  <strong>Chunk {{ i + 1 }}:</strong> {{ chunk.join(', ') }}
                </div>
              }
            </div>
          </div>
        </div>
      </section>

      <!-- Conditional Pipes -->
      <section class="demo-section">
        <h3>Conditional Pipes</h3>
        
        <div class="conditional-demos">
          <div class="default-demo">
            <h4>Default Value Pipe</h4>
            <div class="input-group">
              <label>Optional Value:</label>
              <input type="text" [(ngModel)]="optionalValue" placeholder="Leave empty to see default">
            </div>
            <p><strong>With Default:</strong> {{ optionalValue | default:'No value provided' }}</p>
          </div>

          <div class="pluralize-demo">
            <h4>Pluralize Pipe</h4>
            <div class="examples">
              <p>{{ 0 | pluralize:'item' }}</p>
              <p>{{ 1 | pluralize:'item' }}</p>
              <p>{{ 5 | pluralize:'item' }}</p>
              <p>{{ 1 | pluralize:'child':'children' }}</p>
              <p>{{ 3 | pluralize:'child':'children' }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Interactive Pipe Playground -->
      <section class="demo-section">
        <h3>Pipe Playground</h3>
        
        <div class="playground">
          <div class="input-group">
            <label>Input Text:</label>
            <textarea [(ngModel)]="playgroundInput" rows="3" placeholder="Enter text to experiment with pipes"></textarea>
          </div>
          
          <div class="pipe-options">
            <label class="checkbox-label">
              <input type="checkbox" [(ngModel)]="applyTruncate">
              Truncate ({{ truncateLength }} chars)
            </label>
            <input type="range" [(ngModel)]="truncateLength" min="10" max="100" [disabled]="!applyTruncate">
            
            <label class="checkbox-label">
              <input type="checkbox" [(ngModel)]="applySlug">
              Convert to Slug
            </label>
            
            <label class="checkbox-label">
              <input type="checkbox" [(ngModel)]="applyInitials">
              Extract Initials
            </label>
          </div>
          
          <div class="playground-output">
            <h4>Output:</h4>
            @if (getPlaygroundOutput(); as output) {
              <div class="output-text">{{ output }}</div>
            }
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .pipes-container {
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

    .pipe-demo {
      margin-bottom: 25px;
      padding: 20px;
      background: white;
      border-radius: 6px;
      border: 1px solid #e9ecef;
    }

    .pipe-demo h4 {
      margin-top: 0;
      color: #007bff;
    }

    .input-group {
      margin-bottom: 15px;
    }

    .input-group label {
      display: block;
      margin-bottom: 5px;
      font-weight: 500;
      color: #495057;
    }

    .input-group input,
    .input-group textarea,
    .input-group select {
      width: 100%;
      padding: 8px 12px;
      border: 1px solid #ced4da;
      border-radius: 4px;
      font-size: 14px;
    }

    .output-group {
      background: #e9ecef;
      padding: 15px;
      border-radius: 4px;
      border-left: 4px solid #007bff;
    }

    .output-group p {
      margin: 5px 0;
    }

    .controls {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
      margin-bottom: 20px;
      padding: 15px;
      background: white;
      border-radius: 6px;
      border: 1px solid #e9ecef;
    }

    .control-group {
      display: flex;
      flex-direction: column;
    }

    .user-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 15px;
      margin-bottom: 25px;
    }

    .user-card {
      display: flex;
      align-items: center;
      padding: 15px;
      background: white;
      border-radius: 6px;
      border: 1px solid #e9ecef;
      transition: all 0.3s ease;
    }

    .user-card:hover {
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      transform: translateY(-2px);
    }

    .user-card.active {
      border-left: 4px solid #28a745;
    }

    .user-card.inactive {
      border-left: 4px solid #dc3545;
      opacity: 0.7;
    }

    .user-avatar {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: linear-gradient(45deg, #007bff, #28a745);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      margin-right: 15px;
    }

    .user-info h4 {
      margin: 0 0 5px 0;
      color: #495057;
    }

    .user-info p {
      margin: 2px 0;
      font-size: 0.9em;
      color: #6c757d;
    }

    .grouping-demo {
      margin-top: 25px;
      padding: 20px;
      background: white;
      border-radius: 6px;
      border: 1px solid #e9ecef;
    }

    .role-group {
      margin-bottom: 20px;
    }

    .role-group h5 {
      margin: 0 0 10px 0;
      color: #495057;
      padding: 8px 12px;
      background: #e9ecef;
      border-radius: 4px;
    }

    .grouped-users {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .user-tag {
      padding: 4px 8px;
      background: #007bff;
      color: white;
      border-radius: 12px;
      font-size: 0.85em;
    }

    .time-demos {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
    }

    .time-demo {
      padding: 20px;
      background: white;
      border-radius: 6px;
      border: 1px solid #e9ecef;
    }

    .time-demo h4 {
      margin-top: 0;
      color: #007bff;
    }

    .time-demo ul {
      list-style: none;
      padding: 0;
    }

    .time-demo li {
      padding: 5px 0;
      border-bottom: 1px solid #f1f1f1;
    }

    .utility-demos {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
    }

    .file-demo,
    .math-demo,
    .percentage-demo {
      padding: 20px;
      background: white;
      border-radius: 6px;
      border: 1px solid #e9ecef;
    }

    .file-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .file-item {
      display: flex;
      align-items: center;
      padding: 10px;
      background: #f8f9fa;
      border-radius: 4px;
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

    .file-details {
      font-size: 0.85em;
      color: #6c757d;
      margin-top: 2px;
    }

    .math-results {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 10px;
      margin-top: 15px;
    }

    .math-results p {
      margin: 5px 0;
      padding: 8px;
      background: #f8f9fa;
      border-radius: 4px;
      font-size: 0.9em;
    }

    .calc-inputs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15px;
      margin-bottom: 15px;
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

    .array-demos {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 20px;
    }

    .reverse-demo,
    .chunk-demo {
      padding: 20px;
      background: white;
      border-radius: 6px;
      border: 1px solid #e9ecef;
    }

    .chunks {
      margin-top: 15px;
    }

    .chunk {
      padding: 8px;
      margin-bottom: 5px;
      background: #f8f9fa;
      border-radius: 4px;
      font-size: 0.9em;
    }

    .conditional-demos {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
    }

    .default-demo,
    .pluralize-demo {
      padding: 20px;
      background: white;
      border-radius: 6px;
      border: 1px solid #e9ecef;
    }

    .examples p {
      margin: 5px 0;
      padding: 8px;
      background: #f8f9fa;
      border-radius: 4px;
      font-family: monospace;
    }

    .playground {
      padding: 25px;
      background: white;
      border-radius: 6px;
      border: 1px solid #e9ecef;
    }

    .pipe-options {
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin: 20px 0;
      padding: 15px;
      background: #f8f9fa;
      border-radius: 4px;
    }

    .checkbox-label {
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
    }

    .checkbox-label input[type="checkbox"] {
      width: auto;
    }

    .playground-output {
      margin-top: 20px;
    }

    .output-text {
      padding: 15px;
      background: #e3f2fd;
      border-radius: 4px;
      border-left: 4px solid #2196f3;
      font-family: monospace;
      font-size: 14px;
      word-break: break-all;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .user-grid {
        grid-template-columns: 1fr;
      }
      
      .controls {
        grid-template-columns: 1fr;
      }
      
      .time-demos,
      .utility-demos,
      .array-demos,
      .conditional-demos {
        grid-template-columns: 1fr;
      }
      
      .calc-inputs {
        grid-template-columns: 1fr;
      }
    }

    /* Highlight styles for highlight pipe */
    :global(mark) {
      background-color: #ffeb3b;
      padding: 2px 4px;
      border-radius: 2px;
    }
  `]
})
export class PipesDemoComponent {
  // Text transformation properties
  sampleText = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.";
  searchTerm = "ipsum";
  highlightText = "This is a sample text with multiple words that can be highlighted when searching for specific terms like Angular, TypeScript, or components.";
  personName = "John Michael Smith Jr.";

  // Array data
  users: User[] = [
    { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "admin", joinDate: new Date('2022-01-15'), isActive: true, score: 92.5 },
    { id: 2, name: "Bob Wilson", email: "bob@example.com", role: "user", joinDate: new Date('2022-03-20'), isActive: true, score: 78.3 },
    { id: 3, name: "Carol Brown", email: "carol@example.com", role: "moderator", joinDate: new Date('2021-11-10'), isActive: false, score: 85.7 },
    { id: 4, name: "David Lee", email: "david@example.com", role: "user", joinDate: new Date('2023-02-05'), isActive: true, score: 94.1 },
    { id: 5, name: "Eva Martinez", email: "eva@example.com", role: "admin", joinDate: new Date('2022-08-12'), isActive: true, score: 88.9 }
  ];

  // Array manipulation properties
  userFilter = "";
  sortProperty: keyof User = 'name';
  sortDirection: 'asc' | 'desc' = 'asc';

  // Date properties
  currentTime = new Date();
  oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
  yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);
  lastWeek = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  lastMonth = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  durationSeconds = 3725; // 1h 2m 5s

  // File examples
  sampleFiles: FileInfo[] = [
    { name: "document.pdf", size: 2048576, type: "pdf", lastModified: new Date('2023-12-01') },
    { name: "presentation.pptx", size: 15728640, type: "powerpoint", lastModified: new Date('2023-11-28') },
    { name: "spreadsheet.xlsx", size: 512000, type: "excel", lastModified: new Date('2023-12-05') },
    { name: "image.jpg", size: 1048576, type: "image", lastModified: new Date('2023-12-03') },
    { name: "video.mp4", size: 104857600, type: "video", lastModified: new Date('2023-11-30') }
  ];

  // Math properties
  mathNumber = 15.789;

  // Percentage properties
  percentageValue = 75;
  percentageTotal = 100;

  // Array utility properties
  numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  chunkSize = 3;

  // Conditional properties
  optionalValue = "";

  // Playground properties
  playgroundInput = "Angular TypeScript Development";
  applyTruncate = false;
  truncateLength = 20;
  applySlug = false;
  applyInitials = false;

  // Signals for reactive updates
  private _playgroundOutput = signal<string>('');

  getPlaygroundOutput(): string {
    let output = this.playgroundInput;

    if (this.applySlug) {
      // Apply slug transformation
      output = output
        .toLowerCase()
        .replace(/[^a-z0-9 -]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');
    } else if (this.applyInitials) {
      // Apply initials transformation
      const words = output.trim().split(/\s+/);
      output = words
        .map(word => word.charAt(0).toUpperCase())
        .join('');
    }

    if (this.applyTruncate && output.length > this.truncateLength) {
      output = output.substring(0, this.truncateLength) + '...';
    }

    return output;
  }
}