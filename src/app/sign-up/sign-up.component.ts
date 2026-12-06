import {Component, CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import {catchError, of} from 'rxjs';
import {NgIf} from '@angular/common';
import {HttpErrorResponse} from '@angular/common/http';
import {ButtonDirective} from 'primeng/button';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  imports: [
    ReactiveFormsModule,
    NgIf,
    ButtonDirective
  ],
  standalone: true,
  styleUrls: ['./sign-up.component.css'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class SignUpComponent implements OnInit {
  showAnimation = true;
  signUpForm!: FormGroup;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Initialize the form with controls and validation rules
    this.signUpForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['', [Validators.required]]
    });
    setTimeout(() => {
      this.showAnimation = false;
    }, 45000);
  }

  // Getter methods to access form controls more easily
  get nameControl() {
    return this.signUpForm.get('name');
  }

  get emailControl() {
    return this.signUpForm.get('email');
  }

  get passwordControl() {
    return this.signUpForm.get('password');
  }

  get roleControl() {
    return this.signUpForm.get('role');
  }

  /** Inscription sur la page Keycloak : le compte TimeForge est créé à la première visite (/users/me). */
  onSubmit(): void {
    this.authService.register();
  }

}
