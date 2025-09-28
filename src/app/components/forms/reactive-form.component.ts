import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

interface FormData {
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    dateOfBirth: string;
  };
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  preferences: {
    newsletter: boolean;
    notifications: string;
    theme: string;
  };
  skills: string[];
  experience: Array<{
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    current: boolean;
  }>;
}

@Component({
  selector: 'app-reactive-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="form-container">
      <h2>Reactive Forms Demo</h2>
      
      <form [formGroup]="userForm" (ngSubmit)="onSubmit()" class="user-form">
        
        <!-- Personal Information Section -->
        <fieldset formGroupName="personalInfo">
          <legend>Personal Information</legend>
          
          <div class="form-row">
            <div class="form-group">
              <label for="firstName">First Name *</label>
              <input 
                type="text" 
                id="firstName"
                formControlName="firstName"
                [class.error]="isFieldInvalid('personalInfo.firstName')"
              >
              @if (isFieldInvalid('personalInfo.firstName')) {
                <div class="error-message">
                  @if (getFieldError('personalInfo.firstName', 'required')) {
                    First name is required
                  }
                  @if (getFieldError('personalInfo.firstName', 'minlength')) {
                    First name must be at least 2 characters
                  }
                </div>
              }
            </div>

            <div class="form-group">
              <label for="lastName">Last Name *</label>
              <input 
                type="text" 
                id="lastName"
                formControlName="lastName"
                [class.error]="isFieldInvalid('personalInfo.lastName')"
              >
              @if (isFieldInvalid('personalInfo.lastName')) {
                <div class="error-message">Last name is required</div>
              }
            </div>
          </div>

          <div class="form-group">
            <label for="email">Email *</label>
            <input 
              type="email" 
              id="email"
              formControlName="email"
              [class.error]="isFieldInvalid('personalInfo.email')"
            >
            @if (isFieldInvalid('personalInfo.email')) {
              <div class="error-message">
                @if (getFieldError('personalInfo.email', 'required')) {
                  Email is required
                }
                @if (getFieldError('personalInfo.email', 'email')) {
                  Please enter a valid email address
                }
              </div>
            }
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="phone">Phone</label>
              <input 
                type="tel" 
                id="phone"
                formControlName="phone"
                [class.error]="isFieldInvalid('personalInfo.phone')"
              >
              @if (isFieldInvalid('personalInfo.phone')) {
                <div class="error-message">Please enter a valid phone number</div>
              }
            </div>

            <div class="form-group">
              <label for="dateOfBirth">Date of Birth</label>
              <input 
                type="date" 
                id="dateOfBirth"
                formControlName="dateOfBirth"
                [class.error]="isFieldInvalid('personalInfo.dateOfBirth')"
              >
              @if (isFieldInvalid('personalInfo.dateOfBirth')) {
                <div class="error-message">Invalid date of birth</div>
              }
            </div>
          </div>
        </fieldset>

        <!-- Address Section -->
        <fieldset formGroupName="address">
          <legend>Address</legend>
          
          <div class="form-group">
            <label for="street">Street Address</label>
            <input type="text" id="street" formControlName="street">
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="city">City</label>
              <input type="text" id="city" formControlName="city">
            </div>

            <div class="form-group">
              <label for="state">State</label>
              <select id="state" formControlName="state">
                <option value="">Select State</option>
                <option value="CA">California</option>
                <option value="NY">New York</option>
                <option value="TX">Texas</option>
                <option value="FL">Florida</option>
              </select>
            </div>

            <div class="form-group">
              <label for="zipCode">ZIP Code</label>
              <input type="text" id="zipCode" formControlName="zipCode">
            </div>
          </div>

          <div class="form-group">
            <label for="country">Country</label>
            <select id="country" formControlName="country">
              <option value="US">United States</option>
              <option value="CA">Canada</option>
              <option value="UK">United Kingdom</option>
              <option value="AU">Australia</option>
            </select>
          </div>
        </fieldset>

        <!-- Preferences Section -->
        <fieldset formGroupName="preferences">
          <legend>Preferences</legend>
          
          <div class="form-group">
            <label class="checkbox-label">
              <input type="checkbox" formControlName="newsletter">
              Subscribe to newsletter
            </label>
          </div>

          <div class="form-group">
            <label>Notification Preferences</label>
            <div class="radio-group">
              <label class="radio-label">
                <input type="radio" formControlName="notifications" value="email">
                Email only
              </label>
              <label class="radio-label">
                <input type="radio" formControlName="notifications" value="sms">
                SMS only
              </label>
              <label class="radio-label">
                <input type="radio" formControlName="notifications" value="both">
                Both Email and SMS
              </label>
              <label class="radio-label">
                <input type="radio" formControlName="notifications" value="none">
                No notifications
              </label>
            </div>
          </div>

          <div class="form-group">
            <label for="theme">Theme Preference</label>
            <select id="theme" formControlName="theme">
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="auto">Auto</option>
            </select>
          </div>
        </fieldset>

        <!-- Skills Section -->
        <fieldset>
          <legend>Skills</legend>
          <div class="skills-section">
            <div class="form-row">
              <input 
                type="text" 
                #skillInput
                placeholder="Add a skill"
                (keyup.enter)="addSkill(skillInput.value); skillInput.value = ''"
              >
              <button 
                type="button" 
                (click)="addSkill(skillInput.value); skillInput.value = ''"
[disabled]="!skillInput.value || !skillInput.value.trim()"
              >
                Add Skill
              </button>
            </div>
            
            <div formArrayName="skills" class="skills-list">
              @for (skill of skillsFormArray.controls; track $index; let i = $index) {
                <div class="skill-item">
                  <input type="text" [formControlName]="i">
                  <button type="button" (click)="removeSkill(i)" class="remove-btn">×</button>
                </div>
              }
            </div>
          </div>
        </fieldset>

        <!-- Experience Section -->
        <fieldset>
          <legend>Work Experience</legend>
          <div class="experience-section">
            <button type="button" (click)="addExperience()" class="add-btn">
              Add Experience
            </button>
            
            <div formArrayName="experience" class="experience-list">
              @for (exp of experienceFormArray.controls; track $index; let i = $index) {
                <div class="experience-item" [formGroupName]="i">
                  <div class="form-row">
                    <div class="form-group">
                      <label>Company</label>
                      <input type="text" formControlName="company">
                    </div>
                    <div class="form-group">
                      <label>Position</label>
                      <input type="text" formControlName="position">
                    </div>
                  </div>
                  
                  <div class="form-row">
                    <div class="form-group">
                      <label>Start Date</label>
                      <input type="date" formControlName="startDate">
                    </div>
                    <div class="form-group">
                      <label>End Date</label>
                      <input 
                        type="date" 
                        formControlName="endDate"
                        [disabled]="exp.get('current')?.value"
                      >
                    </div>
                    <div class="form-group">
                      <label class="checkbox-label">
                        <input type="checkbox" formControlName="current">
                        Current Position
                      </label>
                    </div>
                  </div>
                  
                  <button type="button" (click)="removeExperience(i)" class="remove-btn">
                    Remove Experience
                  </button>
                </div>
              }
            </div>
          </div>
        </fieldset>

        <!-- Form Actions -->
        <div class="form-actions">
          <button type="submit" [disabled]="userForm.invalid" class="submit-btn">
            Submit Form
          </button>
          <button type="button" (click)="resetForm()" class="reset-btn">
            Reset Form
          </button>
          <button type="button" (click)="fillSampleData()" class="sample-btn">
            Fill Sample Data
          </button>
        </div>
      </form>

      <!-- Form Status Display -->
      <div class="form-status">
        <h3>Form Status</h3>
        <div class="status-grid">
          <div class="status-item">
            <strong>Form Valid:</strong> {{ userForm.valid ? 'Yes' : 'No' }}
          </div>
          <div class="status-item">
            <strong>Form Dirty:</strong> {{ userForm.dirty ? 'Yes' : 'No' }}
          </div>
          <div class="status-item">
            <strong>Form Touched:</strong> {{ userForm.touched ? 'Yes' : 'No' }}
          </div>
          <div class="status-item">
            <strong>Form Errors:</strong> {{ formErrorCount() }}
          </div>
        </div>
        
        @if (showFormValue()) {
          <details class="form-value-details">
            <summary>Form Value (JSON)</summary>
            <pre>{{ formValueJson() }}</pre>
          </details>
        }
      </div>
    </div>
  `,
  styles: [`
    .form-container {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
    }

    .user-form {
      background: #f9f9f9;
      padding: 30px;
      border-radius: 8px;
      border: 1px solid #ddd;
    }

    fieldset {
      border: 2px solid #e9ecef;
      border-radius: 6px;
      padding: 20px;
      margin-bottom: 25px;
      background: white;
    }

    legend {
      padding: 0 10px;
      font-weight: bold;
      color: #007bff;
      font-size: 1.1em;
    }

    .form-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
      margin-bottom: 15px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
    }

    label {
      margin-bottom: 5px;
      font-weight: 500;
      color: #333;
    }

    input, select, textarea {
      padding: 8px 12px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 14px;
      transition: border-color 0.3s ease;
    }

    input:focus, select:focus, textarea:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
    }

    input.error {
      border-color: #dc3545;
    }

    .error-message {
      color: #dc3545;
      font-size: 0.875em;
      margin-top: 5px;
    }

    .checkbox-label, .radio-label {
      display: flex;
      align-items: center;
      margin-bottom: 8px;
      cursor: pointer;
    }

    .checkbox-label input, .radio-label input {
      margin-right: 8px;
      margin-bottom: 0;
    }

    .radio-group {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .skills-section, .experience-section {
      background: #f8f9fa;
      padding: 15px;
      border-radius: 6px;
      border: 1px solid #e9ecef;
    }

    .skills-list {
      display: grid;
      gap: 10px;
      margin-top: 15px;
    }

    .skill-item {
      display: flex;
      gap: 10px;
      align-items: center;
    }

    .skill-item input {
      flex: 1;
    }

    .experience-list {
      margin-top: 15px;
    }

    .experience-item {
      background: white;
      padding: 20px;
      border-radius: 6px;
      border: 1px solid #ddd;
      margin-bottom: 15px;
      position: relative;
    }

    .add-btn, .remove-btn, .submit-btn, .reset-btn, .sample-btn {
      padding: 8px 16px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      transition: background-color 0.3s ease;
    }

    .add-btn {
      background: #28a745;
      color: white;
      margin-bottom: 15px;
    }

    .remove-btn {
      background: #dc3545;
      color: white;
      padding: 4px 8px;
      font-size: 12px;
    }

    .form-actions {
      display: flex;
      gap: 15px;
      justify-content: center;
      margin-top: 30px;
      flex-wrap: wrap;
    }

    .submit-btn {
      background: #007bff;
      color: white;
      padding: 12px 24px;
      font-size: 16px;
    }

    .submit-btn:disabled {
      background: #6c757d;
      cursor: not-allowed;
    }

    .reset-btn {
      background: #6c757d;
      color: white;
    }

    .sample-btn {
      background: #17a2b8;
      color: white;
    }

    .form-status {
      margin-top: 30px;
      padding: 20px;
      background: #e3f2fd;
      border-radius: 6px;
      border: 1px solid #bbdefb;
    }

    .status-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
      margin-bottom: 15px;
    }

    .status-item {
      padding: 10px;
      background: white;
      border-radius: 4px;
      border: 1px solid #e0e0e0;
    }

    .form-value-details {
      margin-top: 15px;
    }

    .form-value-details summary {
      cursor: pointer;
      font-weight: bold;
      margin-bottom: 10px;
    }

    .form-value-details pre {
      background: white;
      padding: 15px;
      border-radius: 4px;
      border: 1px solid #e0e0e0;
      overflow-x: auto;
      font-size: 12px;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .form-row {
        grid-template-columns: 1fr;
      }
      
      .form-actions {
        flex-direction: column;
        align-items: stretch;
      }
    }
  `]
})
export class ReactiveFormComponent implements OnInit {
  userForm!: FormGroup;
  private _showFormValue = signal<boolean>(false);

  showFormValue = this._showFormValue.asReadonly();

  // Computed properties
  formErrorCount = computed(() => {
    return this.countFormErrors(this.userForm);
  });

  formValueJson = computed(() => {
    return JSON.stringify(this.userForm.value, null, 2);
  });

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.createForm();
    this.setupFormSubscriptions();
  }

  private createForm(): void {
    this.userForm = this.fb.group({
      personalInfo: this.fb.group({
        firstName: ['', [Validators.required, Validators.minLength(2)]],
        lastName: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        phone: ['', this.phoneValidator],
        dateOfBirth: ['', this.ageValidator]
      }),
      address: this.fb.group({
        street: [''],
        city: [''],
        state: [''],
        zipCode: [''],
        country: ['US']
      }),
      preferences: this.fb.group({
        newsletter: [false],
        notifications: ['email'],
        theme: ['light']
      }),
      skills: this.fb.array([]),
      experience: this.fb.array([])
    });
  }

  private setupFormSubscriptions(): void {
    // Watch for form value changes
    this.userForm.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe(value => {
        this._showFormValue.set(this.userForm.dirty && this.userForm.valid);
      });

    // Watch for specific field changes
    this.userForm.get('personalInfo.email')?.valueChanges
      .pipe(debounceTime(500))
      .subscribe(email => {
        if (email && this.isValidEmail(email)) {
          console.log('Valid email entered:', email);
        }
      });
  }

  // Custom validators
  private phoneValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (!value) return null;
    
    const phoneRegex = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;
    return phoneRegex.test(value) ? null : { invalidPhone: true };
  }

  private ageValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (!value) return null;
    
    const birthDate = new Date(value);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    
    if (age < 18 || age > 100) {
      return { invalidAge: true };
    }
    
    return null;
  }

  // Form Array getters
  get skillsFormArray(): FormArray {
    return this.userForm.get('skills') as FormArray;
  }

  get experienceFormArray(): FormArray {
    return this.userForm.get('experience') as FormArray;
  }

  // Skills management
  addSkill(skill: string): void {
    if (!skill?.trim()) return;
    
    const skillControl = this.fb.control(skill.trim(), Validators.required);
    this.skillsFormArray.push(skillControl);
  }

  removeSkill(index: number): void {
    this.skillsFormArray.removeAt(index);
  }

  // Experience management
  addExperience(): void {
    const experienceGroup = this.fb.group({
      company: ['', Validators.required],
      position: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: [''],
      current: [false]
    });

    // Add validator to ensure end date is after start date
    experienceGroup.setValidators(this.dateRangeValidator);

    this.experienceFormArray.push(experienceGroup);
  }

  removeExperience(index: number): void {
    this.experienceFormArray.removeAt(index);
  }

  private dateRangeValidator(group: AbstractControl): ValidationErrors | null {
    const startDate = group.get('startDate')?.value;
    const endDate = group.get('endDate')?.value;
    const current = group.get('current')?.value;

    if (!startDate || current) return null;
    if (!endDate) return null;

    return new Date(startDate) < new Date(endDate) ? null : { invalidDateRange: true };
  }

  // Validation helpers
  isFieldInvalid(fieldPath: string): boolean {
    const field = this.getFieldControl(fieldPath);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getFieldError(fieldPath: string, errorType: string): boolean {
    const field = this.getFieldControl(fieldPath);
    return !!(field && field.errors && field.errors[errorType]);
  }

  private getFieldControl(fieldPath: string): AbstractControl | null {
    return this.userForm.get(fieldPath);
  }

  private countFormErrors(formGroup: FormGroup): number {
    let errorCount = 0;
    
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      
      if (control instanceof FormGroup) {
        errorCount += this.countFormErrors(control);
      } else if (control instanceof FormArray) {
        control.controls.forEach(arrayControl => {
          if (arrayControl instanceof FormGroup) {
            errorCount += this.countFormErrors(arrayControl);
          } else if (arrayControl.errors) {
            errorCount++;
          }
        });
      } else if (control?.errors) {
        errorCount++;
      }
    });
    
    return errorCount;
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Form actions
  onSubmit(): void {
    if (this.userForm.valid) {
      const formData: FormData = this.userForm.value;
      console.log('Form submitted:', formData);
      alert('Form submitted successfully! Check console for details.');
    } else {
      console.log('Form is invalid');
      this.markFormGroupTouched(this.userForm);
    }
  }

  resetForm(): void {
    this.userForm.reset();
    this.skillsFormArray.clear();
    this.experienceFormArray.clear();
    this._showFormValue.set(false);
  }

  fillSampleData(): void {
    this.userForm.patchValue({
      personalInfo: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '(555) 123-4567',
        dateOfBirth: '1990-01-15'
      },
      address: {
        street: '123 Main St',
        city: 'Anytown',
        state: 'CA',
        zipCode: '12345',
        country: 'US'
      },
      preferences: {
        newsletter: true,
        notifications: 'both',
        theme: 'dark'
      }
    });

    // Add sample skills
    this.addSkill('JavaScript');
    this.addSkill('Angular');
    this.addSkill('TypeScript');

    // Add sample experience
    this.addExperience();
    this.experienceFormArray.at(0).patchValue({
      company: 'Tech Corp',
      position: 'Frontend Developer',
      startDate: '2020-01-01',
      endDate: '2022-12-31',
      current: false
    });
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      } else if (control instanceof FormArray) {
        control.controls.forEach(arrayControl => {
          if (arrayControl instanceof FormGroup) {
            this.markFormGroupTouched(arrayControl);
          } else {
            arrayControl.markAsTouched();
          }
        });
      } else {
        control?.markAsTouched();
      }
    });
  }
}