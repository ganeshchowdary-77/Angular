import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { LifeInsurance } from './components/life-insurance/life-insurance';
import { HealthInsurance } from './components/health-insurance/health-insurance';
import { VehicleInsurance } from './components/vehicle-insurance/vehicle-insurance';
import { PropertyInsurance } from './components/property-insurance/property-insurance';
import { IndividualInsurance } from './components/individual-insurance/individual-insurance';
import { CorporateInsurance } from './components/corporate-insurance/corporate-insurance';
import { FamilyInsurance } from './components/family-insurance/family-insurance';
import { PageNotFound } from './components/page-not-found/page-not-found';

export const routes: Routes = [

  //default route will be home component
  {
    path: '',
    component: Home
  },
  {
    path: 'home',
    component: Home
  },
  {
    path: 'life-insurance',
    component: LifeInsurance
  },
  {
    path: 'health-insurance',
    component: HealthInsurance
  },
  {
    path: 'vehicle-insurance',
    component: VehicleInsurance
  },
  {
    path: 'property-insurance',
    component: PropertyInsurance
  },
  {
    path: 'individual-insurance',
    component: IndividualInsurance
  },
  {
    path: 'corporate-insurance',
    component: CorporateInsurance
  },
  {
    path: 'family-insurance',
    component: FamilyInsurance
  },
  {
    path: '**',
    component: PageNotFound
  }

];
