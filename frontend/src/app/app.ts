import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Header } from './components/header/header';
import { Job, statusJob } from './models/job.model';
import { JobCard } from './components/job-card/job-card';
import { InputFilter } from './components/shared/input-filter/input-filter';
import { JobsService } from './services/jobsService';
import { Loading } from './services/loading';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
import { JobForm } from './components/job-form/job-form';

@Component({
  imports: [ Header, JobCard, InputFilter, JobForm],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly title = signal('frontend');

  jobsFilter = signal('');
  jobsStatus = signal<statusJob>('Todos');
  private jobsService = inject(JobsService);
  protected loadingService = inject(Loading);

  showForm = signal(false);
  addedJobs = signal<Job[]>([]);

  allJobs = computed(() => [...this.addedJobs(), ...this.jobs()]);

  onJobCreated(newJob: Job): void {
    this.addedJobs.update((list) => [newJob, ...list]);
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

    return this.jobs().filter((item: Job) => {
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
    const list = this.jobs();
    return{
      naoAplicado: list.filter((item) => item.statusJob === 'Não Aplicado').length,
      aplicado: list.filter((item) => item.statusJob === 'Aplicado').length,
      entrevista: list.filter((item) => item.statusJob === 'Entrevista').length,
      todos: list.length
    }
  });

}
