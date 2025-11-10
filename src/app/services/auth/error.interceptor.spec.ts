import { TestBed } from '@angular/core/testing';

import { ErrorInterceptorTsService } from './error.interceptor';

describe('ErrorInterceptorTsService', () => {
  let service: ErrorInterceptorTsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ErrorInterceptorTsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
