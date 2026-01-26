import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PolicyDataModel } from '../models/policydata-model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PolicyBackendService {

  private policyBackendUrl = 'http://localhost:7000/api/policies/admin';
  constructor(private http: HttpClient){ }

  // Get all the policies (active & inactive)
  getPolicies(): Observable<PolicyDataModel[]>{
    return this.http.get<PolicyDataModel[]>(`${this.policyBackendUrl}/all`)
  }

  // getPolicy(id: string): Observable<PolicyDataModel>{
  //   return this.http.get<PolicyDataModel>(`${this.policyBackendUrl}/${id}`);
  // }

  // Create a new policy
  createPolicy(policy: PolicyDataModel): Observable<PolicyDataModel>{
    return this.http.post<PolicyDataModel>(`${this.policyBackendUrl}/create`, policy);
  }

  // Update existing policy
  updatePolicy(updatedPolicy: PolicyDataModel, code: string): Observable<PolicyDataModel>{
    return this.http.put<PolicyDataModel>(`${this.policyBackendUrl}/${code}`, updatedPolicy);
  }

  // Toggle the status of policy (Active | Inactive) (soft delete)
  togglePolicy(code: string): Observable<PolicyDataModel>{
    return this.http.patch<PolicyDataModel>(`${this.policyBackendUrl}/${code}/toggle`, null);
  }

  // Delete the existing policy (hard delete)
  deletePolicy(code: string): Observable<void>{
    return this.http.delete<void>(`${this.policyBackendUrl}/${code}`)
  }

}
