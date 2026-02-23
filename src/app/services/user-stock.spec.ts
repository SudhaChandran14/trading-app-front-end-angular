import { TestBed } from '@angular/core/testing';

import { UserStock } from './user-stock';

describe('UserStock', () => {
  let service: UserStock;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserStock);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
