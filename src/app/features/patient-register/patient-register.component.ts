import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-patient-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './patient-register.component.html',
  styleUrl: './patient-register.component.css'
})
export class PatientRegisterComponent implements OnInit {
  registerForm!: FormGroup;

  // Regex Patterns
  private readonly EMAIL_REGEX = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';
  private readonly PHONE_REGEX = '^(\\+229)?[0-9]{8}$'; // Exemple format Bénin

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    this.registerForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2)]],
      prenom: ['', [Validators.required]],
      email: ['', [
        Validators.required,
        Validators.pattern(this.EMAIL_REGEX)
      ]],
      telephone: ['', [
        Validators.required,
        Validators.pattern(this.PHONE_REGEX)
      ]],
      dateNaissance: ['', [Validators.required]],
      genre: ['M', [Validators.required]]
    });
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      console.log('Données du patient :', this.registerForm.value);
      alert('Inscription réussie !');
    } else {
      this.markFormAsTouched();
    }
  }

  private markFormAsTouched(): void {
    Object.values(this.registerForm.controls).forEach(control => {
      control.markAsTouched();
    });
  }

  // Helpers pour le template
  get f() { return this.registerForm.controls; }
}
