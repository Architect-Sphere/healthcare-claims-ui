export interface Claim {
  id: string;
  claimNumber: string;
  memberId: string;
  providerId: string;
  claimAmount: number;
  status: string;
  submittedAtUtc: string;
}

export interface CreateClaimRequest {
  memberId: string;
  providerId: string;
  claimAmount: number;
  diagnosisCode: string;
}