import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { Job } from '../../models/job.model';
import { InputFilter } from '../shared/input-filter/input-filter';

export const validTechnologiesValidator: ValidatorFn = (
  control: AbstractControl
): ValidationErrors | null => {
  const raw = String(control.value ?? '');
  const techs = raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  return techs.length > 0 ? null : { invalidTech: true };
};

@Component({
  selector: 'app-job-form',
  imports: [ReactiveFormsModule, InputFilter],
  templateUrl: './job-form.html',
  styleUrl: './job-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JobForm {
  private fb = inject(NonNullableFormBuilder);

  jobCreated = output<Job>();
  cancelled = output<void>();

  jobForm = this.fb.group({
    titleJob: ['', [Validators.required, Validators.minLength(3)]],
    company: ['', [Validators.required]],
    local: ['', [Validators.required]],
    model: ['remoto' as Job['model'], [Validators.required]],
    statusJob: ['Não Aplicado' as Job['statusJob'], [Validators.required]],
    technology: ['', [Validators.required, validTechnologiesValidator]],
    salary: [''],
  });

  onSubmit(): void {
    if (this.jobForm.invalid) {
      this.jobForm.markAllAsTouched();
      return;
    }

    const raw = this.jobForm.getRawValue();

    const newJob: Job = {
      id: Date.now(),
      titleJob: raw.titleJob.trim(),
      company: raw.company.trim(),
      local: raw.local.trim(),
      model: raw.model,
      statusJob: raw.statusJob,
      technology: raw.technology
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      salary: raw.salary.trim() || undefined,
      applicationDate: raw.statusJob !== 'Não Aplicado' ? new Date() : undefined,
    };

    this.jobCreated.emit(newJob);
    this.jobForm.reset();
  }
}