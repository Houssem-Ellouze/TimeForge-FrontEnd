import { HttpInterceptorFn } from '@angular/common/http';
import { from, switchMap } from 'rxjs';
import { keycloak } from './keycloak';

/**
 * Ajoute le jeton Keycloak aux appels de l'API de la plateforme (URL relatives : même origine, puis la
 * passerelle). Jamais vers un autre domaine : le jeton ne doit pas fuiter vers un tiers.
 */
export const platformAuthInterceptor: HttpInterceptorFn = (request, next) => {
  if (/^[a-z]+:\/\//i.test(request.url) || !keycloak.authenticated) {
    return next(request);
  }
  // Jeton valide au moins 30 s : rafraîchi en silence si besoin.
  return from(keycloak.updateToken(30).catch(() => false)).pipe(
    switchMap(() => next(request.clone({ setHeaders: { Authorization: `Bearer ${keycloak.token}` } }))),
  );
};
