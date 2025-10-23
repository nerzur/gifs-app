import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { KeycloakOperationService } from 'src/app/shared/services/keycloak.service';
import { DeployLog } from '../interfaces/deployLog.interface';

@Injectable({
  providedIn: 'root'
})
export class DeployService {

  private http = inject(HttpClient);

  private keycloak = inject(KeycloakOperationService);

  loadDeploys(): Observable<DeployLog[]> {
    return this.http.get<DeployLog[]>('http://localhost:5239/api/DeployLog', {
      headers: {
        'Authorization': 'Bearer ' + this.keycloak.getToken()
      }
    });
  }

  loadDeployById(id: string): Observable<DeployLog> {
    return this.http.get<DeployLog>('http://localhost:5239/api/DeployLog/' + id, {
      headers: {
        'Authorization': 'Bearer ' + this.keycloak.getToken()
      }
    })
  }

  saveDeploy(deployLog: DeployLog): Observable<DeployLog> {
    return this.http.post<DeployLog>('http://localhost:5239/api/DeployLog',
      deployLog,
      {
        headers: {
          'Authorization': 'Bearer ' + this.keycloak.getToken()
        }
      })
  }

  deleteDeploy(id: string): Observable<DeployLog> {
    return this.http.delete<DeployLog>('http://localhost:5239/api/DeployLog/' + id, {
      headers: {
        'Authorization': 'Bearer ' + this.keycloak.getToken()
      }
    })
  }

}
