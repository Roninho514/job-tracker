import { Component, computed, signal } from '@angular/core';
import { Header } from './components/header/header';
import { Job, statusJob } from './models/job.model';
import { JobCard } from './components/job-card/job-card';
import { InputFilter } from './components/shared/input-filter/input-filter';

@Component({
  imports: [ Header, JobCard, InputFilter],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');

  jobs = signal<Job[]>([]);
  jobsFilter = signal('');
  jobsStatus = signal<statusJob>('Todos');

  ngOnInit() {
      this.jobs.set([
        {
          id: 1,
          titleJob: 'Desenvolvedor Frontend Angular',
          company: 'Stefanini Group',
          local: 'São Paulo, SP',
          technology: ['Angular', 'TypeScript', 'NgRx', 'RxJS'],
          model: 'remoto',
          statusJob: 'Aplicado',
          applicationDate: new Date('2026-12-07'),
          salary: 'R$ 8.500 - R$ 11.000',
          benefits: ['VA/VR', 'Plano de Saúde']
        },
        {
          id: 2,
          titleJob: 'Dev Frontend Pleno (Vue / TS)',
          company: 'Localiza&Co',
          local: 'Belo Horizonte, MG',
          technology: ['Vue.js', 'TypeScript', 'Pinia', 'Tailwind'],
          model: 'hibrido',
          statusJob: 'Entrevista',
          applicationDate: new Date('2026-12-05'),
          salary: 'R$ 9.500 - R$ 12.000'
        },
        {
          id: 3,
          titleJob: 'Engenheiro .NET + Angular',
          company: 'Itaú Unibanco',
          local: 'São Paulo, SP',
          technology: ['Angular', '.NET 8', 'C#', 'SQL Server'],
          model: 'hibrido',
          statusJob: 'Não Aplicado'
        }
    ]);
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
