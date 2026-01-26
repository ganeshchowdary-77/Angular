import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { PolicyService } from '../../services/policy-service';

@Component({
  selector: 'app-vehicle-insurance',
  imports: [CommonModule],
  templateUrl: './vehicle-insurance.html',
  styleUrl: './vehicle-insurance.css',
})
export class VehicleInsurance {
  private policyService = inject(PolicyService);
  vehicleInsurancePolicies = this.policyService.vehicleInsurancePolicies;
}
