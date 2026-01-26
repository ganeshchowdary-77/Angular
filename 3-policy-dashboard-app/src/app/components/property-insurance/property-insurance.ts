import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { PolicyService } from '../../services/policy-service';

@Component({
  selector: 'app-property-insurance',
  imports: [CommonModule],
  templateUrl: './property-insurance.html',
  styleUrl: './property-insurance.css',
})
export class PropertyInsurance {
  private policyService = inject(PolicyService);
  propertyInsurancePolicies = this.policyService.propertyInsurancePolicies
}
