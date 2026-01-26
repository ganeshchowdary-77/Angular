import { Component, inject } from '@angular/core';
import { PolicyService } from '../../services/policy-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-health-insurance',
  imports: [CommonModule],
  templateUrl: './health-insurance.html',
  styleUrl: './health-insurance.css',
})
export class HealthInsurance {
  //Inject policy Service
  private policyService = inject(PolicyService);

  //get the health insurance data
  healthInsurancePolicies = this.policyService.healthInsurancePolicies;
}
