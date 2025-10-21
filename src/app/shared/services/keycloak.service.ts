import { inject, Injectable } from '@angular/core';
import Keycloak from 'keycloak-js';

@Injectable({ providedIn: 'root' })
export class KeycloakOperationService {

  keycloak = inject(Keycloak);

  isLoggedIn(): boolean {
    return this.keycloak.authenticated ?? false;
  }

  logout(): void {
    this.keycloak.logout();
  }

  getUserProfile(): any {
    return this.keycloak.loadUserProfile();
  }

  getRoles():string[] {
    const resources:any = this.keycloak.resourceAccess;
    let roles: string[] = resources['web-api'].roles;
    console.log(resources)
    return roles;
  }

  getToken(): string {
    return this.keycloak.token?? '';
  }
  // Add other methods as needed for token access, user info retrieval, etc.}
}
