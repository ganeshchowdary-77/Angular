import { Injectable, inject, signal, computed } from '@angular/core';
import { PolicyBackendService } from './policybackend-service';
import { PolicyDataModel } from '../models/policydata-model';
import { PolicyType } from '../models/policy.enums';
import { PolicyCategory } from '../models/policy.enums';
import { toSignal } from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root',
})
export class PolicyService {

  private policyBackend = inject(PolicyBackendService);

  // Base Signal
  allPolicies = toSignal(
    this.policyBackend.getPolicies(),
    { initialValue: [] as PolicyDataModel[] }
  );

  // Active Policies Signal

  // cleaner way if no {} braces then default it will return that statement
  // activePolicies = computed(() =>
  // this.allPolicies().filter(policy => policy.isActive)
  // );

  // we must explicity return as we are using {} braces
  activePolicies = computed(() => {
    return this.allPolicies().filter(policy => policy.isActive);
  });


  // Inactive Policies Signal
  inActivePolicies = computed(() => {
    return this.allPolicies().filter(policy => !policy.isActive);
  });

  // life insurance policies
  lifeInsurancePolicies = computed(() => {
    return this.allPolicies().filter(policy => policy.policyType == PolicyType.LIFE);
  });

  // health insurance policies
  healthInsurancePolicies = computed(() => {
    return this.allPolicies().filter(policy => policy.policyType == PolicyType.HEALTH);
  });

  // vehicle insurance policies
  vehicleInsurancePolicies = computed(() => {
    return this.allPolicies().filter(policy => policy.policyType == PolicyType.VEHICLE);
  });

  // property insurance policies
  propertyInsurancePolicies = computed(() => {
    return this.allPolicies().filter(policy => policy.policyType == PolicyType.PROPERTY);
  });

  // individual insurance policies
  individualInsurancePolicies = computed(() => {
    return this.allPolicies().filter(policy => policy.policyCategory == PolicyCategory.INDIVIDUAL);
  });

  // corporate insurance policies
  corporateInsurancePolicies = computed(() => {
    return this.allPolicies().filter(policy => policy.policyCategory == PolicyCategory.CORPORATE);
  });

  // family insurance policies
  familyInsurancePolicies = computed(() => {
    return this.allPolicies().filter(policy => policy.policyCategory == PolicyCategory.FAMILY);
  });

}
