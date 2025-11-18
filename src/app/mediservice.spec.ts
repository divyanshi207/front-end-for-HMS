import { TestBed } from '@angular/core/testing';

import { Mediservice } from './mediservice';

describe('Mediservice', () => {
  let service: Mediservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Mediservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
