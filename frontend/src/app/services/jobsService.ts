import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Job } from '../models/job.model';
import { map } from 'rxjs';

@Service()
export class JobsService {
    private http = inject(HttpClient);

    getJobs(){
        return this.http.get<Job[]>('/jobs.json').pipe(
            map((jobs) => 
                jobs.map((job) =>({
                    ...job,
                    applicationDate: job.applicationDate
                    ? new Date(job.applicationDate)
                    : undefined,
                })
            ))
        )
    }

}
