export interface Job {
    id : number;
    titleJob: string;
    company: string;
    local: string;
    technology: string[];
    model:'hibrido'| 'remoto' | 'presencial';
    statusJob: 'Não Aplicado' | 'Aplicado' | 'Entrevista';
    applicationDate?: Date;
    salary?: string;
    benefits ?: string[];
    img?: string;
}