import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Job } from '../../models/job.model';

@Component({
  imports: [],
  selector: 'app-job-card',
  styleUrl: './job-card.scss',
  templateUrl: './job-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JobCard {
  job = input.required<Job>();
}
