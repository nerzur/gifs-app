import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { KeycloakOperationService } from 'src/app/shared/services/keycloak.service';

@Injectable({
  providedIn: 'root'
})
export class DeployService {

  private http = inject(HttpClient);

  private keycloak = inject(KeycloakOperationService);

  constructor() {
    this.loadDeploys
  }

  loadDeploys(){
    let token = this.keycloak.getToken();
    // console.log(token);
    this.http.get('http://localhost:5239/api/DeployLog', {
      headers: {
        'Authorization': 'Bearer '+ token
      }
    }).subscribe({
      next: (deploys) => {
        console.log('Deploys recibidos:', deploys);
      },
      error: (err) => {
        console.error('Error al cargar los deploys:', err);
        // Aquí puedes ver el objeto de error completo, que suele incluir el status (ej. 401, 403).
      }
    });
  }

}
