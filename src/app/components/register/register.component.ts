import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { merge } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UserData } from '../../models/userdata.model';
import { UserDataService } from '../../services/userdata.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatDialogModule,
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  readonly dialogRef = inject(MatDialogRef<RegisterComponent>);
  readonly data = inject<UserData>(MAT_DIALOG_DATA);

  // ✅ Add these fields so ngModel in the template has something to bind to
  username: string = '';
  password: string = '';
  gender: string = '';
  bio: string = '';
  avatarUrl: string = '';


  readonly email = new FormControl('', [
    Validators.required,
    Validators.email,
  ]);
  errorMessage = signal('');

  constructor(private userDataService: UserDataService) {
    merge(this.email.statusChanges, this.email.valueChanges)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.updateErrorMessage());
  }

  updateErrorMessage() {
    if (this.email.hasError('required')) {
      this.errorMessage.set('You must enter a value');
    } else if (this.email.hasError('email')) {
      this.errorMessage.set('Not a valid email');
    } else {
      this.errorMessage.set('');
    }
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  // ✅ Optional: this is only necessary if your HTML uses `username()` (function) instead of `username` (property)
  usernameFn(): string {
    return this.username;
  }

  register() {
    if (!this.username || !this.email.value || !this.password || !this.gender || !this.bio || !this.avatarUrl) {
      this.errorMessage.set('All fields are required');
      return;
    }
    this.userDataService.registerUser(this.username, this.email.value, this.password, this.gender, this.bio, this.avatarUrl)
      .subscribe({
        next: () => {
          this.dialogRef.close();
        },
        error: (err) => {
          this.errorMessage.set(err.error?.error || 'Registration failed');
        }
      });
  }
}
