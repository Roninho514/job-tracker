import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Job } from '../models/job.model';
import { catchError, filter, map, of } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class JobsService {
    private http = inject(HttpClient);

    getJobs(term:string = ''){
        const normalizedTerm = term.trim().toLocaleLowerCase();
        return this.http.get<Job[]>('/jobs.json').pipe(
            map((jobs) =>
                jobs
                    .map((job) => ({
                        ...job,
                        applicationDate: job.applicationDate
                            ? new Date(job.applicationDate)
                            : undefined,
                    }))
                    .filter((job) => {
                        if (!normalizedTerm) return true;
                        return (
                            job.titleJob.toLowerCase().includes(normalizedTerm) ||
                            job.company.toLowerCase().includes(normalizedTerm) ||
                            job.technology.some((tech) =>
                                tech.toLowerCase().includes(normalizedTerm)
                            )
                        );
                    })
            ),catchError((error) => {
                console.error('Erro ao buscar vagas:', error);
                return of([] as Job[]);
            })
        );
    }

}
