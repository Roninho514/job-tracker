import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { JobsStore } from '../../store/jobs.store';

@Component({
  imports: [],
  selector: 'app-stats-page',
  styleUrl: './stats-page.scss',
  templateUrl: './stats-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatsPage {
  readonly store = inject(JobsStore);

  percent(part: number, total: number): number {
    return total === 0 ? 0 : Math.round((part / total) * 100);
  }
}
