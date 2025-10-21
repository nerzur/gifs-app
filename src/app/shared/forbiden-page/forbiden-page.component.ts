import { Component, inject } from '@angular/core';
import { KeycloakOperationService } from '../services/keycloak.service';

@Component({
  selector: 'app-forbiden-page',
  imports: [],
  templateUrl: './forbiden-page.component.html',
})
export class ForbidenPageComponent {

  keycloak = inject(KeycloakOperationService);

  isLoggedIn(): boolean {
    return this.keycloak.isLoggedIn();
  }

  logout() {
    this.keycloak.logout();
  }
 }
