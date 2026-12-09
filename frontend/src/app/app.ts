import { Component, signal } from '@angular/core';
import { Header } from './components/header/header';
import { Job } from './models/job.model';
import { JobCard } from './components/job-card/job-card';

@Component({
  imports: [ Header, JobCard],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
  jobs: Job[] = [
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
];
}
