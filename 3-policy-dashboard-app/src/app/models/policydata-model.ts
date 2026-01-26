import { PolicyCategory, PolicyType, PremiumFrequency } from "./policy.enums";

export interface PolicyDataModel {
  policyCode: string,       // Unique Business Key
  policyName: string,
  policyType: PolicyType,         // Enum: Life, Health, Vehicle, Property
  policyCategory: PolicyCategory, // Enum: Individual, Corporate, Family
  coverageAmount: number,
  premiumAmount: number,
  premiumFrequency: PremiumFrequency, // Enum: Monthly, Quarterly, Yearly
  durationYears: number,
  maxClaimAmount: number,
  waitingPeriodDays: number,
  renewable: boolean,
  gracePeriodDays: number,
  isActive: boolean              // Soft Delete Flag
}
