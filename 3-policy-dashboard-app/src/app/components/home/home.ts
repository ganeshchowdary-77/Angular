import { Component, inject } from '@angular/core';
import { PolicyService } from '../../services/policy-service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  // import Router and inject in constructor as private only to create instance.
  constructor(private router: Router){}

  // get the policy service injector
  private policyService = inject(PolicyService);

  // cards data in dashboard
  // kept public because templates should access them
  activePolicies = this.policyService.activePolicies;
  inActivePolicies = this.policyService.inActivePolicies;
  totalPolicies = this.policyService.allPolicies;

  // list by policy types
  lifeInsurancePolicies = this.policyService.lifeInsurancePolicies;
  healthInsurancePolicies = this.policyService.healthInsurancePolicies;
  vehicleInsurancePolicies = this.policyService.vehicleInsurancePolicies;
  propertyInsurancePolicies = this.policyService.propertyInsurancePolicies;

  // list by policy categories
  individualInsurancePolicies = this.policyService.individualInsurancePolicies;
  corporateInsurancePolicies = this.policyService.corporateInsurancePolicies;
  familyInsurancePolicies = this.policyService.familyInsurancePolicies;


  navToLife(){
    this.router.navigateByUrl("life-insurance");
  }

  navToHealth(){
    this.router.navigateByUrl("health-insurance");
  }

  navToVehicle(){
    this.router.navigateByUrl("vehicle-insurance");
  }

  navToProperty(){
    this.router.navigateByUrl("property-insurance");
  }

  navToIndividual(){
    this.router.navigateByUrl("individual-insurance");
  }

  navToCorporate(){
    this.router.navigateByUrl("corporate-insurance");
  }

  navToFamily(){
    this.router.navigateByUrl("family-insurance");
  }

}
