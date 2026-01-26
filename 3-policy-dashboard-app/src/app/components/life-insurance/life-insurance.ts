import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { PolicyService } from '../../services/policy-service';

@Component({
  selector: 'app-life-insurance',
  imports: [CommonModule],
  templateUrl: './life-insurance.html',
  styleUrl: './life-insurance.css',
})
export class LifeInsurance {
  private policyService = inject(PolicyService);
  lifeInsurancePolicies = this.policyService.lifeInsurancePolicies;
}
