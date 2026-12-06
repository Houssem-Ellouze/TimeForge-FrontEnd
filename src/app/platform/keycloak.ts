import Keycloak from 'keycloak-js';

/**
 * Identité unique de la plateforme TimeForge : Keycloak (OpenID Connect, code d'autorisation + PKCE).
 * Une seule instance pour toute l'application. Le jeton reste en mémoire, jamais dans localStorage :
 * une faille XSS ne pourrait pas le lire pour l'utiliser ailleurs.
 *
 * La session Keycloak (cookie sur le domaine de Keycloak) est partagée avec la messagerie servie sous
 * /messages/ : se connecter ici suffit, la messagerie obtient son jeton sans redemander le mot de passe.
 */
export const keycloak = new Keycloak({
  url: 'http://localhost:8180',
  realm: 'timeforge',
  clientId: 'timeforge-web',
});

/** Compte TimeForge (service Users) relié à l'identité Keycloak, mis en cache pour le code existant. */
const USER_KEY = 'user';

export async function initPlatformAuth(): Promise<void> {
  try {
    await keycloak.init({
      // Pages publiques (accueil) accessibles sans connexion ; session reprise en silence si elle existe.
      onLoad: 'check-sso',
      silentCheckSsoRedirectUri: `${location.origin}/silent-check-sso.html`,
      pkceMethod: 'S256',
      checkLoginIframe: false,
    });
  } catch (error) {
    console.warn('Keycloak indisponible : navigation en mode non connecté', error);
    return;
  }
  if (!keycloak.authenticated) {
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem('jwtToken'); // ancien login (déprécié)
    return;
  }
  // Première visite : le service Users crée ou relie le compte, puis renvoie son identifiant.
  const response = await fetch('/gateway/users/me', { headers: { Authorization: `Bearer ${keycloak.token}` } });
  if (response.ok) {
    localStorage.setItem(USER_KEY, JSON.stringify(await response.json()));
  }
}
