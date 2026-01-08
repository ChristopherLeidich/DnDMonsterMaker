import { TestBed } from '@angular/core/testing';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { RoleGuard } from './roleguard.service';
import { provideHttpClient } from '@angular/common/http';

describe('RoleGuard', () => {
  let service: RoleGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [],
      providers: [provideHttpClientTesting(), provideHttpClient()]
    });
    service = TestBed.inject(RoleGuard);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
