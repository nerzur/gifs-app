import { Component, inject } from '@angular/core';
import { environment } from '@environments/environment';
import { KeycloakOperationService } from '../../../../shared/services/keycloak.service';

@Component({
  selector: 'gifs-side-menu-header',
  imports: [],
  templateUrl: './gifs-side-menu-header.component.html',
})
export class GifsSideMenuHeaderComponent {

  envs = environment
  keycloakService = inject(KeycloakOperationService);
  userProfile: any | null = null;

  constructor() {
    this.keycloakService.getUserProfile().then((data: any) => {
      this.userProfile = data;
      // console.log(this.userProfile);
    });

    // console.log({roles : this.keycloakService.getRoles()});

  }


  logout() {
    this.keycloakService.logout();
  }
 }
