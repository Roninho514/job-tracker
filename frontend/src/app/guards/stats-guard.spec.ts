import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';
import { statsGuard } from './stats-guard';

describe('statsGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => statsGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
