import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Header } from './components/header/header';
import { Job, statusJob } from './models/job.model';
import { JobCard } from './components/job-card/job-card';
import { InputFilter } from './components/shared/input-filter/input-filter';
import { JobsService } from './services/jobsService';
import { Loading } from './services/loading';

@Component({
  imports: [ Header, JobCard, InputFilter],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly title = signal('frontend');

  jobs = signal<Job[]>([]);
  jobsFilter = signal('');
  jobsStatus = signal<statusJob>('Todos');

  private jobsService = inject(JobsService);
  protected loadingService = inject(Loading);

  ngOnInit() {
      this.jobsService.getJobs().subscribe({
          next:(data) => this.jobs.set(data),
          error: (err) => console.error('Erro ao buscar vagas:', err),
      });
  }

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
