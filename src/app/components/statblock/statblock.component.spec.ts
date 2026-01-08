import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { StatblockComponent } from './statblock.component';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

describe('StatblockComponent', () => {
  let component: StatblockComponent;
  let fixture: ComponentFixture<StatblockComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatblockComponent],
      providers: [provideHttpClientTesting(), provideHttpClient(), provideRouter([])],
    })
      .compileComponents();

    fixture = TestBed.createComponent(StatblockComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
