import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClaimService } from '../../core/services/claim.service';
import { Claim } from '../../core/models/claim.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {

  private claimService = inject(ClaimService);

  claims: Claim[] = [];

  loading = true;

  ngOnInit(): void {
    this.claimService.getClaims().subscribe({
      next: (response) => {
        this.claims = response;
        this.loading = false;
      },
      error: (error) => {
        console.error('Unable to retrieve claims', error);
        this.loading = false;
      }
    });
  }

  get totalClaims(): number {
    return this.claims.length;
  }

  get pendingClaims(): number {
    return this.claims.filter(
      x => x.status === 'Submitted' ||
           x.status === 'UnderReview'
    ).length;
  }

  get approvedClaims(): number {
    return this.claims.filter(
      x => x.status === 'Approved'
    ).length;
  }
}