import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { environment } from './environments/environment';
import { Router } from '@angular/router';
import { UserStateService } from './user/user-state-service.service';
import { keycloak } from './platform/keycloak';

/**
 * Authentification de la plateforme : Keycloak (voir platform/keycloak.ts).
 * L'API publique de ce service est conservée pour ne pas toucher aux écrans existants ; la connexion par
 * mot de passe envoyée au service Users (ancien login HS256) n'est plus utilisée par ce front.
 */
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;
  private currentUserSubject = new BehaviorSubject<any>(null);

  private readonly USER_KEY = 'user';

  constructor(private http: HttpClient,
              private router: Router,
              private userStateService: UserStateService) {}

  setCurrentUser(user: any): void {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }

  getCurrentUser(): any {
    const userStr = localStorage.getItem(this.USER_KEY);
    if (!userStr) {
      throw new Error('User not found in localStorage');
    }
    return JSON.parse(userStr);
  }

  getCurrentUserId(): string {
    const userId = this.getCurrentUser().id;
    if (!userId) {
      throw new Error('User ID not found - please login');
    }
    return userId;
  }

  isAuthenticated(): Observable<boolean> {
    return of(!!keycloak.authenticated);
  }

  /** Connexion sur la page Keycloak, puis retour sur l'application. */
  login(redirectPath = '/menu'): Promise<void> {
    return keycloak.login({ redirectUri: location.origin + redirectPath });
  }

  /** Inscription sur la page Keycloak (si le realm l'autorise). */
  register(): Promise<void> {
    return keycloak.register({ redirectUri: location.origin + '/menu' });
  }

  getToken(): string | null {
    return keycloak.token ?? null;
  }

  /** Déconnexion de toute la plateforme (session Keycloak), messagerie comprise. */
  logout(): void {
    localStorage.removeItem(this.USER_KEY);
    localStorage.removeItem('jwtToken');
    this.userStateService.updateUser(null);
    keycloak.logout({ redirectUri: location.origin + '/home' });
  }

  getHeaders(): HttpHeaders {
    return new HttpHeaders().set('Authorization', `Bearer ${this.getToken()}`);
  }

  loadUserFromStorage(): void {
    const userData = localStorage.getItem(this.USER_KEY);
    if (userData) {
      this.currentUserSubject.next(JSON.parse(userData));
    }
  }

  // Mot de passe : géré par Keycloak ; ces appels restent pour les comptes de l'ancien login.
  resetPasswordbyId(userId: string): Observable<string> {
    return this.http.post(`${this.apiUrl}/${userId}/reset-password`, {}, { responseType: 'text' });
  }

  requestPasswordReset(email: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/forgot-password`, { email });
  }

  resetPassword(token: string, newPassword: string): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(`${this.apiUrl}/reset-password`, { token, password: newPassword }, { headers });
  }
}
