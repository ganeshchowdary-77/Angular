import { Component, inject } from '@angular/core';
import { PolicyService } from '../../services/policy-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-corporate-insurance',
  imports: [CommonModule],
  templateUrl: './corporate-insurance.html',
  styleUrl: './corporate-insurance.css',
})
export class CorporateInsurance {
  private policyService = inject(PolicyService);
  corporateInsurancePolicies = this.policyService.corporateInsurancePolicies;
  
}
