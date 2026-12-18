import { computed, inject } from '@angular/core';
import { tapResponse } from '@ngrx/operators';
import {
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { debounceTime, distinctUntilChanged, pipe, switchMap } from 'rxjs';
import { Job, statusJob } from '../models/job.model';
import { JobsService } from '../services/jobsService';

// 1. Formato do estado global (antigo State do Reducer)
type JobsState = {
  jobs: Job[];
  addedJobs: Job[];
  filter: string;
  status: statusJob;
};

const initialState: JobsState = {
  jobs: [],
  addedJobs: [],
  filter: '',
  status: 'Todos',
};

export const JobsStore = signalStore(
  // Registra a store como singleton global (igual @Injectable({ providedIn: 'root' }))
  { providedIn: 'root' },

  // 2. withState: cria automaticamente um Signal para cada propriedade (store.jobs(), store.filter(), etc.)
  withState(initialState),

  // 3. withComputed: são os antigos Selectors, escritos com computed() puro
  withComputed(({ jobs, addedJobs, filter, status }) => {
    const allJobs = computed(() => [...addedJobs(), ...jobs()]);

    const filteredJobs = computed(() => {
      const term = filter().toLowerCase().trim();
      const currentStatus = status();

      return allJobs().filter((item) => {
        const matchesStatus =
          currentStatus === 'Todos' || item.statusJob === currentStatus;

        const matchesText =
          !term ||
          item.titleJob.toLowerCase().includes(term) ||
          item.company.toLowerCase().includes(term) ||
          item.technology.some((x) => x.toLowerCase().includes(term));

        return matchesStatus && matchesText;
      });
    });

    const statusCount = computed(() => {
      const list = allJobs();
      return {
        naoAplicado: list.filter((i) => i.statusJob === 'Não Aplicado').length,
        aplicado: list.filter((i) => i.statusJob === 'Aplicado').length,
        entrevista: list.filter((i) => i.statusJob === 'Entrevista').length,
        todos: list.length,
      };
    });

    // Agrupa as vagas por empresa para a página Empresas
    const companiesSummary = computed(() => {
      const map = new Map<
        string,
        {
          company: string;
          local: string;
          totalJobs: number;
          technologies: string[];
          latestStatus: Job['statusJob'];
          latestRole: string;
          model: Job['model'];
        }
      >();

      for (const job of allJobs()) {
        const existing = map.get(job.company);
        if (!existing) {
          map.set(job.company, {
            company: job.company,
            local: job.local,
            totalJobs: 1,
            technologies: [...job.technology],
            latestStatus: job.statusJob,
            latestRole: job.titleJob,
            model: job.model,
          });
        } else {
          existing.totalJobs += 1;
          existing.technologies = Array.from(
            new Set([...existing.technologies, ...job.technology])
          );
        }
      }

      return Array.from(map.values());
    });

    // Totais por modelo de trabalho para a página Estatísticas
    const modelSummary = computed(() => {
      const list = allJobs();
      return {
        remoto: list.filter((i) => i.model === 'remoto').length,
        hibrido: list.filter((i) => i.model === 'hibrido').length,
        presencial: list.filter((i) => i.model === 'presencial').length,
      };
    });

    return {
      allJobs,
      filteredJobs,
      statusCount,
      companiesSummary,
      modelSummary,
    };
  }),

  // 4. withMethods: substitui Actions + Reducers + Effects em um só lugar
  withMethods((store, jobsService = inject(JobsService)) => ({
    setFilter(filter: string): void {
      patchState(store, { filter });
    },

    setStatus(status: statusJob): void {
      patchState(store, { status });
    },

    addJob(newJob: Job): void {
      patchState(store, (state) => ({
        addedJobs: [newJob, ...state.addedJobs],
      }));
    },

    // rxMethod substitui os Effects: aceita tanto string quanto Signal<string>
    loadJobs: rxMethod<string>(
      pipe(
        debounceTime(400),
        distinctUntilChanged(),
        switchMap((term) =>
          jobsService.getJobs(term).pipe(
            tapResponse({
              next: (jobs) => patchState(store, { jobs }),
              error: (err) => console.error('Erro na store:', err),
            })
          )
        )
      )
    ),
  })),

  // 5. withHooks: roda automaticamente quando a store nasce (onInit)
  withHooks({
    onInit(store) {
      // Passar o signal `store.filter` faz o rxMethod reagir toda vez que filter mudar!
      store.loadJobs(store.filter);
    },
  })
);