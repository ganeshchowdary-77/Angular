import { Component, inject } from '@angular/core';
import { PolicyService } from '../../services/policy-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-family-insurance',
  imports: [CommonModule],
  templateUrl: './family-insurance.html',
  styleUrl: './family-insurance.css',
})
export class FamilyInsurance {
  private policyService = inject(PolicyService);
  familyInsurancePolicies = this.policyService.familyInsurancePolicies;

}
