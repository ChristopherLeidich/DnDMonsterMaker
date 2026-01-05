import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BehaviorSubject } from 'rxjs';
import { By } from '@angular/platform-browser';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ProfilecardComponent } from './profilecard.component';
import { AuthService } from '../../services/auth/auth.service';

describe('ProfilecardComponent (Jest)', () => {
  let component: ProfilecardComponent;
  let fixture: ComponentFixture<ProfilecardComponent>;

  // --- Reactive streams ---
  let isLoggedIn$: BehaviorSubject<boolean>;
  let currentUser$: BehaviorSubject<any>;

  // --- Mocks ---
  let authServiceMock: {
    isLoggedIn$: BehaviorSubject<boolean>;
    currentUser$: BehaviorSubject<any>;
    logout: jest.Mock;
  };

  let matDialogMock: {
    open: jest.Mock;
  };

  let routerMock: {
    navigate: jest.Mock;
  };

  beforeEach(async () => {
    isLoggedIn$ = new BehaviorSubject<boolean>(false);
    currentUser$ = new BehaviorSubject<any>(null);

    authServiceMock = {
      isLoggedIn$,
      currentUser$,
      logout: jest.fn()
    };

    matDialogMock = {
      open: jest.fn()
    };

    routerMock = {
      navigate: jest.fn()
    };

    await TestBed.configureTestingModule({
      imports: [ProfilecardComponent],
      providers: [
        { provide: AuthService, useValue: authServiceMock },
        { provide: MatDialog, useValue: matDialogMock },
        { provide: Router, useValue: routerMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProfilecardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // ----------------------------
  // LOGGED OUT
  // ----------------------------
  it('should show login button when not logged in', () => {
    const loginButton = fixture.debugElement.query(By.css('button.auth-button'));
    const profileCard = fixture.debugElement.query(By.css('mat-card'));

    expect(loginButton).toBeTruthy();
    expect(profileCard).toBeNull();
  });

  it('should open login dialog when login button is clicked', () => {
    const loginButton = fixture.debugElement.query(By.css('button.auth-button'));
    loginButton.nativeElement.click();

    expect(matDialogMock.open).toHaveBeenCalled();
  });

  // ----------------------------
  // LOGGED IN
  // ----------------------------
  it('should show profile card with user data when logged in', () => {
    isLoggedIn$.next(true);
    currentUser$.next({
      username: 'john_doe',
      email: 'john@example.com',
      profile: {
        bio: 'Hello world',
        gender: 'Male',
        avatarUrl: 'avatar.png'
      }
    });

    fixture.detectChanges();

    const profileCard = fixture.debugElement.query(By.css('mat-card'));
    const username = fixture.debugElement.query(By.css('mat-card-title'));
    const email = fixture.debugElement.query(By.css('mat-card-subtitle'));

    expect(profileCard).toBeTruthy();
    expect(username.nativeElement.textContent).toContain('john_doe');
    expect(email.nativeElement.textContent).toContain('john@example.com');
  });

  it('should logout and navigate to homepage when logout button is clicked', () => {
    isLoggedIn$.next(true);
    fixture.detectChanges();

    const logoutButton = fixture.debugElement.query(By.css('button.auth-button'));
    logoutButton.nativeElement.click();

    expect(authServiceMock.logout).toHaveBeenCalledTimes(1);
    expect(routerMock.navigate).toHaveBeenCalledWith(['homepage']);
  });
});