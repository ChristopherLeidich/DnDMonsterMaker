import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { MonsterEditorComponent } from './monster-editor.component';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

describe('MonsterEditorComponent', () => {
  let component: MonsterEditorComponent;
  let fixture: ComponentFixture<MonsterEditorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonsterEditorComponent],
      providers: [provideHttpClientTesting(), provideHttpClient(), provideRouter([])]
    })
      .compileComponents();

    fixture = TestBed.createComponent(MonsterEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
