import {Component, CUSTOM_ELEMENTS_SCHEMA, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, Validators} from '@angular/forms';
import { AuthService } from '../../auth.service';  // Import the AuthService
import {Router, RouterLink} from '@angular/router';

import {NgIf} from '@angular/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: true,
  imports: [
    FormsModule,

    RouterLink,

    NgIf
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  errorMessage: string | null = null;
  username: string = '';
  password: string = '';
  loading: boolean = false;
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}



  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
    // La page de connexion de la plateforme est celle de Keycloak : on y va directement.
    this.login();
  }

  /** Connexion unique : le mot de passe est saisi chez Keycloak, jamais dans ce front. */
  login(): void {
    this.loading = true;
    this.authService.login('/menu');
  }


}
