import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
  priority: 'low' | 'medium' | 'high';
  contactMethod: 'email' | 'phone' | 'both';
  subscribe: boolean;
  agreeToTerms: boolean;
}

@Component({
  selector: 'app-template-driven-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="form-container">
      <h2>Template-Driven Forms Demo</h2>
      
      <form #contactForm="ngForm" (ngSubmit)="onSubmit(contactForm)" class="contact-form">
        
        <!-- Name Field -->
        <div class="form-group">
          <label for="name">Full Name *</label>
          <input 
            type="text" 
            id="name"
            name="name"
            [(ngModel)]="formData.name"
            #nameField="ngModel"
            required
            minlength="2"
            maxlength="50"
            [class.error]="nameField.invalid && nameField.touched"
            placeholder="Enter your full name"
          >
          @if (nameField.invalid && nameField.touched) {
            <div class="error-message">
              @if (nameField.errors?.['required']) {
                Name is required
              }
              @if (nameField.errors?.['minlength']) {
                Name must be at least 2 characters long
              }
              @if (nameField.errors?.['maxlength']) {
                Name cannot exceed 50 characters
              }
            </div>
          }
        </div>

        <!-- Email Field -->
        <div class="form-group">
          <label for="email">Email Address *</label>
          <input 
            type="email" 
            id="email"
            name="email"
            [(ngModel)]="formData.email"
            #emailField="ngModel"
            required
            email
            [class.error]="emailField.invalid && emailField.touched"
            placeholder="your.email@example.com"
          >
          @if (emailField.invalid && emailField.touched) {
            <div class="error-message">
              @if (emailField.errors?.['required']) {
                Email is required
              }
              @if (emailField.errors?.['email']) {
                Please enter a valid email address
              }
            </div>
          }
        </div>

        <!-- Subject Field -->
        <div class="form-group">
          <label for="subject">Subject *</label>
          <select 
            id="subject"
            name="subject"
            [(ngModel)]="formData.subject"
            #subjectField="ngModel"
            required
            [class.error]="subjectField.invalid && subjectField.touched"
          >
            <option value="">Select a subject</option>
            <option value="general">General Inquiry</option>
            <option value="support">Technical Support</option>
            <option value="sales">Sales Question</option>
            <option value="feedback">Feedback</option>
            <option value="bug">Bug Report</option>
            <option value="feature">Feature Request</option>
          </select>
          @if (subjectField.invalid && subjectField.touched) {
            <div class="error-message">Please select a subject</div>
          }
        </div>

        <!-- Priority Field -->
        <div class="form-group">
          <label>Priority Level</label>
          <div class="radio-group">
            <label class="radio-label">
              <input 
                type="radio" 
                name="priority" 
                value="low"
                [(ngModel)]="formData.priority"
              >
              Low Priority
            </label>
            <label class="radio-label">
              <input 
                type="radio" 
                name="priority" 
                value="medium"
                [(ngModel)]="formData.priority"
              >
              Medium Priority
            </label>
            <label class="radio-label">
              <input 
                type="radio" 
                name="priority" 
                value="high"
                [(ngModel)]="formData.priority"
              >
              High Priority
            </label>
          </div>
        </div>

        <!-- Contact Method -->
        <div class="form-group">
          <label for="contactMethod">Preferred Contact Method</label>
          <select 
            id="contactMethod"
            name="contactMethod"
            [(ngModel)]="formData.contactMethod"
          >
            <option value="email">Email</option>
            <option value="phone">Phone</option>
            <option value="both">Both Email and Phone</option>
          </select>
        </div>

        <!-- Message Field -->
        <div class="form-group">
          <label for="message">Message *</label>
          <textarea 
            id="message"
            name="message"
            [(ngModel)]="formData.message"
            #messageField="ngModel"
            required
            minlength="10"
            maxlength="1000"
            rows="6"
            [class.error]="messageField.invalid && messageField.touched"
            placeholder="Please describe your inquiry in detail..."
          ></textarea>
          <div class="character-count">
            {{ formData.message.length }}/1000 characters
            @if (formData.message.length > 950) {
              <span class="warning">({{ 1000 - formData.message.length }} remaining)</span>
            }
          </div>
          @if (messageField.invalid && messageField.touched) {
            <div class="error-message">
              @if (messageField.errors?.['required']) {
                Message is required
              }
              @if (messageField.errors?.['minlength']) {
                Message must be at least 10 characters long
              }
              @if (messageField.errors?.['maxlength']) {
                Message cannot exceed 1000 characters
              }
            </div>
          }
        </div>

        <!-- Checkboxes -->
        <div class="form-group">
          <label class="checkbox-label">
            <input 
              type="checkbox" 
              name="subscribe"
              [(ngModel)]="formData.subscribe"
            >
            Subscribe to our newsletter for updates and promotions
          </label>
        </div>

        <div class="form-group">
          <label class="checkbox-label">
            <input 
              type="checkbox" 
              name="agreeToTerms"
              [(ngModel)]="formData.agreeToTerms"
              #termsField="ngModel"
              required
              [class.error]="termsField.invalid && termsField.touched"
            >
            I agree to the <a href="#" target="_blank">Terms of Service</a> and <a href="#" target="_blank">Privacy Policy</a> *
          </label>
          @if (termsField.invalid && termsField.touched) {
            <div class="error-message">You must agree to the terms to continue</div>
          }
        </div>

        <!-- Form Actions -->
        <div class="form-actions">
          <button 
            type="submit" 
            [disabled]="contactForm.invalid || isSubmitting()"
            class="submit-btn"
          >
            @if (isSubmitting()) {
              <span class="spinner"></span>
              Submitting...
            } @else {
              Send Message
            }
          </button>
          
          <button 
            type="button" 
            (click)="resetForm(contactForm)"
            class="reset-btn"
            [disabled]="isSubmitting()"
          >
            Reset Form
          </button>
          
          <button 
            type="button" 
            (click)="fillSampleData()"
            class="sample-btn"
            [disabled]="isSubmitting()"
          >
            Fill Sample Data
          </button>
        </div>
      </form>

      <!-- Form Status Display -->
      <div class="form-status">
        <h3>Form Status</h3>
        <div class="status-grid">
          <div class="status-item" [class]="contactForm.valid ? 'valid' : 'invalid'">
            <strong>Form Valid:</strong> {{ contactForm.valid ? 'Yes' : 'No' }}
          </div>
          <div class="status-item" [class]="contactForm.dirty ? 'dirty' : 'pristine'">
            <strong>Form Dirty:</strong> {{ contactForm.dirty ? 'Yes' : 'No' }}
          </div>
          <div class="status-item" [class]="contactForm.touched ? 'touched' : 'untouched'">
            <strong>Form Touched:</strong> {{ contactForm.touched ? 'Yes' : 'No' }}
          </div>
          <div class="status-item">
            <strong>Submission Count:</strong> {{ submissionCount() }}
          </div>
        </div>

        <!-- Individual Field Status -->
        <div class="field-status">
          <h4>Field Status</h4>
          <div class="field-grid">
            <div class="field-item">
              <strong>Name:</strong> 
              <span [class]="getFieldStatusClass(nameField)">
                {{ getFieldStatus(nameField) }}
              </span>
            </div>
            <div class="field-item">
              <strong>Email:</strong> 
              <span [class]="getFieldStatusClass(emailField)">
                {{ getFieldStatus(emailField) }}
              </span>
            </div>
            <div class="field-item">
              <strong>Subject:</strong> 
              <span [class]="getFieldStatusClass(subjectField)">
                {{ getFieldStatus(subjectField) }}
              </span>
            </div>
            <div class="field-item">
              <strong>Message:</strong> 
              <span [class]="getFieldStatusClass(messageField)">
                {{ getFieldStatus(messageField) }}
              </span>
            </div>
          </div>
        </div>

        <!-- Form Data Preview -->
        @if (contactForm.valid && contactForm.dirty) {
          <details class="form-preview">
            <summary>Form Data Preview</summary>
            <div class="preview-content">
              <p><strong>Name:</strong> {{ formData.name }}</p>
              <p><strong>Email:</strong> {{ formData.email }}</p>
              <p><strong>Subject:</strong> {{ getSubjectLabel(formData.subject) }}</p>
              <p><strong>Priority:</strong> {{ formData.priority | titlecase }}</p>
              <p><strong>Contact Method:</strong> {{ getContactMethodLabel(formData.contactMethod) }}</p>
              <p><strong>Newsletter:</strong> {{ formData.subscribe ? 'Yes' : 'No' }}</p>
              <div class="message-preview">
                <strong>Message:</strong>
                <div class="message-text">{{ formData.message }}</div>
              </div>
            </div>
          </details>
        }
      </div>

      <!-- Submission History -->
      @if (submissionHistory().length > 0) {
        <div class="submission-history">
          <h3>Recent Submissions</h3>
          <div class="history-list">
            @for (submission of submissionHistory(); track submission.timestamp) {
              <div class="history-item">
                <div class="history-header">
                  <strong>{{ submission.data.name }}</strong>
                  <span class="timestamp">{{ submission.timestamp | date:'medium' }}</span>
                </div>
                <div class="history-details">
                  <span class="subject">{{ getSubjectLabel(submission.data.subject) }}</span>
                  <span class="priority priority-{{ submission.data.priority }}">
                    {{ submission.data.priority | titlecase }}
                  </span>
                </div>
              </div>
            }
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .form-container {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
    }

    .contact-form {
      background: #f9f9f9;
      padding: 30px;
      border-radius: 8px;
      border: 1px solid #ddd;
      margin-bottom: 30px;
    }

    .form-group {
      margin-bottom: 20px;
    }

    label {
      display: block;
      margin-bottom: 5px;
      font-weight: 500;
      color: #333;
    }

    input, select, textarea {
      width: 100%;
      padding: 10px 12px;
      border: 2px solid #ddd;
      border-radius: 4px;
      font-size: 14px;
      transition: all 0.3s ease;
      box-sizing: border-box;
    }

    input:focus, select:focus, textarea:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
    }

    input.error, select.error, textarea.error {
      border-color: #dc3545;
      background-color: #fff5f5;
    }

    .error-message {
      color: #dc3545;
      font-size: 0.875em;
      margin-top: 5px;
      display: flex;
      align-items: center;
    }

    .error-message::before {
      content: "⚠";
      margin-right: 5px;
    }

    .radio-group {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-top: 8px;
    }

    .radio-label, .checkbox-label {
      display: flex;
      align-items: center;
      cursor: pointer;
      font-weight: normal;
    }

    .radio-label input, .checkbox-label input {
      width: auto;
      margin-right: 8px;
      margin-bottom: 0;
    }

    .checkbox-label a {
      color: #007bff;
      text-decoration: none;
    }

    .checkbox-label a:hover {
      text-decoration: underline;
    }

    .character-count {
      text-align: right;
      font-size: 0.875em;
      color: #6c757d;
      margin-top: 5px;
    }

    .character-count .warning {
      color: #dc3545;
      font-weight: bold;
    }

    .form-actions {
      display: flex;
      gap: 15px;
      justify-content: center;
      margin-top: 30px;
      flex-wrap: wrap;
    }

    .submit-btn, .reset-btn, .sample-btn {
      padding: 12px 24px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 16px;
      font-weight: 500;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .submit-btn {
      background: #007bff;
      color: white;
    }

    .submit-btn:hover:not(:disabled) {
      background: #0056b3;
      transform: translateY(-1px);
    }

    .submit-btn:disabled {
      background: #6c757d;
      cursor: not-allowed;
      transform: none;
    }

    .reset-btn {
      background: #6c757d;
      color: white;
    }

    .reset-btn:hover:not(:disabled) {
      background: #545b62;
    }

    .sample-btn {
      background: #17a2b8;
      color: white;
    }

    .sample-btn:hover:not(:disabled) {
      background: #138496;
    }

    .spinner {
      width: 16px;
      height: 16px;
      border: 2px solid transparent;
      border-top: 2px solid currentColor;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .form-status {
      background: #e3f2fd;
      padding: 20px;
      border-radius: 6px;
      border: 1px solid #bbdefb;
      margin-bottom: 30px;
    }

    .status-grid, .field-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
      margin-bottom: 20px;
    }

    .status-item, .field-item {
      padding: 10px;
      background: white;
      border-radius: 4px;
      border: 1px solid #e0e0e0;
    }

    .status-item.valid {
      border-left: 4px solid #28a745;
    }

    .status-item.invalid {
      border-left: 4px solid #dc3545;
    }

    .status-item.dirty {
      border-left: 4px solid #ffc107;
    }

    .status-item.touched {
      border-left: 4px solid #17a2b8;
    }

    .field-status h4 {
      margin-bottom: 15px;
      color: #495057;
    }

    .field-valid {
      color: #28a745;
      font-weight: bold;
    }

    .field-invalid {
      color: #dc3545;
      font-weight: bold;
    }

    .field-pending {
      color: #ffc107;
      font-weight: bold;
    }

    .form-preview {
      margin-top: 20px;
    }

    .form-preview summary {
      cursor: pointer;
      font-weight: bold;
      padding: 10px;
      background: white;
      border-radius: 4px;
      border: 1px solid #e0e0e0;
    }

    .preview-content {
      background: white;
      padding: 15px;
      border-radius: 4px;
      border: 1px solid #e0e0e0;
      margin-top: 5px;
    }

    .preview-content p {
      margin: 8px 0;
    }

    .message-preview {
      margin-top: 15px;
    }

    .message-text {
      background: #f8f9fa;
      padding: 10px;
      border-radius: 4px;
      border: 1px solid #e9ecef;
      margin-top: 5px;
      white-space: pre-wrap;
    }

    .submission-history {
      background: #f8f9fa;
      padding: 20px;
      border-radius: 6px;
      border: 1px solid #e9ecef;
    }

    .history-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .history-item {
      background: white;
      padding: 15px;
      border-radius: 4px;
      border: 1px solid #e0e0e0;
    }

    .history-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
    }

    .timestamp {
      font-size: 0.875em;
      color: #6c757d;
    }

    .history-details {
      display: flex;
      gap: 15px;
      align-items: center;
    }

    .subject {
      color: #495057;
    }

    .priority {
      padding: 2px 8px;
      border-radius: 12px;
      font-size: 0.75em;
      font-weight: bold;
      text-transform: uppercase;
    }

    .priority-low {
      background: #d4edda;
      color: #155724;
    }

    .priority-medium {
      background: #fff3cd;
      color: #856404;
    }

    .priority-high {
      background: #f8d7da;
      color: #721c24;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .form-actions {
        flex-direction: column;
        align-items: stretch;
      }
      
      .status-grid, .field-grid {
        grid-template-columns: 1fr;
      }
      
      .history-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 5px;
      }
    }
  `]
})
export class TemplateDrivenFormComponent {
  private _isSubmitting = signal<boolean>(false);
  private _submissionCount = signal<number>(0);
  private _submissionHistory = signal<Array<{data: ContactForm, timestamp: Date}>>([]);

  isSubmitting = this._isSubmitting.asReadonly();
  submissionCount = this._submissionCount.asReadonly();
  submissionHistory = this._submissionHistory.asReadonly();

  formData: ContactForm = {
    name: '',
    email: '',
    subject: '',
    message: '',
    priority: 'medium',
    contactMethod: 'email',
    subscribe: false,
    agreeToTerms: false
  };

  async onSubmit(form: any): Promise<void> {
    if (form.valid && !this._isSubmitting()) {
      this._isSubmitting.set(true);
      
      try {
        // Simulate API call
        await this.simulateSubmission();
        
        // Add to history
        this._submissionHistory.update(history => [
          { data: { ...this.formData }, timestamp: new Date() },
          ...history.slice(0, 4) // Keep only last 5 submissions
        ]);
        
        this._submissionCount.update(count => count + 1);
        
        alert('Message sent successfully!');
        this.resetForm(form);
        
      } catch (error) {
        alert('Failed to send message. Please try again.');
      } finally {
        this._isSubmitting.set(false);
      }
    }
  }

  resetForm(form: any): void {
    form.resetForm();
    this.formData = {
      name: '',
      email: '',
      subject: '',
      message: '',
      priority: 'medium',
      contactMethod: 'email',
      subscribe: false,
      agreeToTerms: false
    };
  }

  fillSampleData(): void {
    this.formData = {
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      subject: 'support',
      message: 'I am having trouble with the login functionality. When I try to log in with my credentials, I get an error message saying "Invalid username or password" even though I am certain my credentials are correct. I have tried resetting my password but the issue persists. Could you please help me resolve this issue?',
      priority: 'high',
      contactMethod: 'both',
      subscribe: true,
      agreeToTerms: true
    };
  }

  getFieldStatus(field: any): string {
    if (field.pristine) return 'Pristine';
    if (field.invalid) return 'Invalid';
    if (field.valid) return 'Valid';
    return 'Pending';
  }

  getFieldStatusClass(field: any): string {
    if (field.pristine) return 'field-pending';
    if (field.invalid) return 'field-invalid';
    if (field.valid) return 'field-valid';
    return 'field-pending';
  }

  getSubjectLabel(subject: string): string {
    const subjects: Record<string, string> = {
      'general': 'General Inquiry',
      'support': 'Technical Support',
      'sales': 'Sales Question',
      'feedback': 'Feedback',
      'bug': 'Bug Report',
      'feature': 'Feature Request'
    };
    return subjects[subject] || subject;
  }

  getContactMethodLabel(method: string): string {
    const methods: Record<string, string> = {
      'email': 'Email Only',
      'phone': 'Phone Only',
      'both': 'Email and Phone'
    };
    return methods[method] || method;
  }

  private simulateSubmission(): Promise<void> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate 90% success rate
        if (Math.random() > 0.1) {
          resolve();
        } else {
          reject(new Error('Network error'));
        }
      }, 2000);
    });
  }
}