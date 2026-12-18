import { Component, inject } from '@angular/core';
import { JobsStore } from '../../store/jobs.store';

@Component({
  imports: [],
  selector: 'app-companies-page',
  styleUrl: './companies-page.scss',
  templateUrl: './companies-page.html',
})
export class CompaniesPage {
  readonly store = inject(JobsStore);
}
