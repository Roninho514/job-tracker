import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
import { JobCard } from '../../components/job-card/job-card';
import { JobForm } from '../../components/job-form/job-form';
import { InputFilter } from '../../components/shared/input-filter/input-filter';
import { Job, statusJob } from '../../models/job.model';
import { JobsService } from '../../services/jobsService';
import { Loading } from '../../services/loading';
import { JobsStore } from '../../store/jobs.store';

@Component({
  imports: [  JobCard, InputFilter, JobForm],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dashboard {

  jobsFilter = signal('');
  jobsStatus = signal<statusJob>('Todos');
  private jobsService = inject(JobsService);
  readonly store = inject(JobsStore);
  protected loadingService = inject(Loading);

  showForm = signal(false);
  addedJobs = signal<Job[]>([]);

  allJobs = computed(() => [...this.addedJobs(), ...this.jobs()]);

  onJobCreated(newJob: Job): void {
    this.store.addJob(newJob);
    this.showForm.set(false);
  }

  jobs = toSignal(
    toObservable(this.jobsFilter).pipe(
      debounceTime(400),
      distinctUntilChanged(),
      switchMap((termo) =>
        this.jobsService.getJobs(termo)
      )
    ),
    { initialValue: [] as Job[] }
  );

  

  valueReturnFilter = computed(() => {
    const term = this.jobsFilter().toLowerCase().trim();
    const status = this.jobsStatus();

    return this.allJobs().filter((item: Job) => {
      const matchesStatus = status === 'Todos' || item.statusJob === status;

      const matchesText =
        !term ||
        item.titleJob.toLowerCase().includes(term) ||
        item.company.toLowerCase().includes(term) ||
        item.technology.some((x) => x.toLowerCase().includes(term));

      return matchesStatus && matchesText;
    });
  });



  statusCount = computed(() => {
    const list = this.allJobs();
    return{
      naoAplicado: list.filter((item) => item.statusJob === 'Não Aplicado').length,
      aplicado: list.filter((item) => item.statusJob === 'Aplicado').length,
      entrevista: list.filter((item) => item.statusJob === 'Entrevista').length,
      todos: list.length
    }
  });

}
