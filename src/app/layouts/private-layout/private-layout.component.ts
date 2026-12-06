import {Component, OnDestroy, OnInit} from '@angular/core';
import {RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {User, UserService} from '../../user/user.service';
import {AsyncPipe, NgClass, NgForOf, NgIf} from '@angular/common';
import {Subscription, switchMap, timer} from 'rxjs';
import {UserStateService} from '../../user/user-state-service.service';
import {AuthService} from '../../auth.service';
import {MESSAGES_URL, MessagingService} from '../../platform/messaging';

@Component({
  selector: 'app-private-layout',
  templateUrl: './private-layout.component.html',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    NgIf,
    NgForOf,
    AsyncPipe,
    NgClass
  ],
  standalone: true,
  styleUrls: ['./private-layout.component.css']
})
export class PrivateLayoutComponent implements OnInit, OnDestroy {

  /** Rafraîchissement du badge de la messagerie (le temps réel reste dans la messagerie elle-même). */
  private static readonly UNREAD_REFRESH_MS = 30_000;

  user: any = null;
  users: User[] = [];
  currentTime: string = '';
  unread = 0;
  readonly messagesUrl = MESSAGES_URL;
  private intervalId: any;
  private unreadSubscription?: Subscription;

  constructor(private userService: UserService,
              private userStateService: UserStateService,
              private authService: AuthService,
              private messaging: MessagingService,
  ) {}

  ngOnInit(): void {
    const userData = localStorage.getItem('user');
    if (userData && userData !== 'undefined') {
      try {
        this.user = JSON.parse(userData);
        this.userStateService.updateUser(this.user);
      } catch (error) {
        console.error('Error parsing user data:', error);
        this.clearInvalidUserData();
      }
    }

    this.loadUsers();
    this.unreadSubscription = timer(0, PrivateLayoutComponent.UNREAD_REFRESH_MS)
      .pipe(switchMap(() => this.messaging.unreadCount()))
      .subscribe(count => this.unread = count);
    this.updateTime();
    this.intervalId = setInterval(() => this.updateTime(), 1000);
  }

  updateTime(): void {
    this.currentTime = new Date().toLocaleTimeString();
  }

  ngOnDestroy(): void {
    this.unreadSubscription?.unsubscribe();
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  private clearInvalidUserData(): void {
    localStorage.removeItem('user');
    this.user = null;
  }

  private loadUsers(): void {
    this.userService.findAllUsers().subscribe({
      next: (users) => this.users = users,
      error: (err) => console.error('Failed to load users:', err)
    });
  }

  toggleSidebar() {
    const wrapper = document.getElementById('wrapper');
    wrapper?.classList.toggle('toggled');
  }

  /** Déconnexion Keycloak : quitte toute la plateforme, messagerie comprise. */
  logout(): void {
    this.authService.logout();
  }

  getPhotoUrl(): string | null {
    if (!this.user?.photoBase64 || !this.user.photoContentType) return null;
    return `data:${this.user.photoContentType};base64,${this.user.photoBase64}`;
  }
}
