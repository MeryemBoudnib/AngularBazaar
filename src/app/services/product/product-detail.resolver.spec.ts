import { TestBed } from '@angular/core/testing';

import { ProductDetailResolverTsService } from './product-detail.resolver';

describe('ProductDetailResolverTsService', () => {
  let service: ProductDetailResolverTsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductDetailResolverTsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
