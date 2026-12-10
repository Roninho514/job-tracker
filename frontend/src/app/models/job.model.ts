export interface Job {
    id : number;
    titleJob: string;
    company: string;
    local: string;
    technology: string[];
    model:'hibrido'| 'remoto' | 'presencial';
    statusJob: statusJob;
    applicationDate?: Date;
    salary?: string;
    benefits ?: string[];
    img?: string;
}


export type statusJob = 'Não Aplicado' | 'Aplicado' | 'Entrevista' | 'Todos';
