import { Component, inject } from '@angular/core';
import { PolicyService } from '../../services/policy-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-individual-insurance',
  imports: [CommonModule],
  templateUrl: './individual-insurance.html',
  styleUrl: './individual-insurance.css',
})
export class IndividualInsurance {
  private policyService = inject(PolicyService);
  individualInsurancePolicies = this.policyService.individualInsurancePolicies;
}
