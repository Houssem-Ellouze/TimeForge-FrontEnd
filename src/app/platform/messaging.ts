import { Component, Injectable, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';

/** Adresse de la messagerie (service de collaboration), servie sur la même origine sous /messages/. */
export const MESSAGES_URL = '/messages/';

interface ConversationSummary {
  id: string;
  projectId: string | null;
  unreadCount: number;
}

/** Lien entre le front principal et la messagerie : messages non lus, canal d'un projet. */
@Injectable({ providedIn: 'root' })
export class MessagingService {
  constructor(private http: HttpClient) {}

  /** Total des messages non lus, ou 0 si la messagerie ne répond pas (elle ne doit pas casser la page). */
  unreadCount(): Observable<number> {
    return this.conversations().pipe(map(list => list.reduce((total, c) => total + (c.unreadCount ?? 0), 0)));
  }

  /** Lien vers le canal de discussion d'un projet, ou null si le canal n'existe pas (encore). */
  projectChannelUrl(projectId: string): Observable<string | null> {
    return this.conversations().pipe(
      map(list => list.find(c => c.projectId === projectId)),
      map(channel => (channel ? `${MESSAGES_URL}c/${channel.id}` : null)),
    );
  }

  private conversations(): Observable<ConversationSummary[]> {
    return this.http.get<ConversationSummary[]>('/gateway/api/conversations').pipe(catchError(() => of([])));
  }
}

/** Anciennes routes du chat (/collaborations, /chat/:id) : redirigées vers la messagerie de la plateforme. */
@Component({ standalone: true, template: '' })
export class MessagesRedirectComponent implements OnInit {
  ngOnInit(): void {
    location.assign(MESSAGES_URL);
  }
}
