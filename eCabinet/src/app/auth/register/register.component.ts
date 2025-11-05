import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule,RouterLink],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  ngOnInit(): void {
    this.userForm = this.fb.group({
      identifiant: ['', Validators.required],
      nom: ['', [Validators.required, Validators.pattern(/^[A-Za-z]+$/)]],  
      prenom: ['', [Validators.required, Validators.pattern(/^[A-Za-z]+$/)]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]], 
      cnrps: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      username: ['', [Validators.required, Validators.email]], 
      password: ['', [Validators.required, Validators.minLength(6)]], 
      age: ['', [Validators.required, Validators.min(18)]], 
      mchronique: [null, [Validators.required, Validators.min(1)]],
      role: ['ROLE_AGENT', Validators.required]
    } ,{
    validators: this.passwordsMatchValidator
  });
  }
  errorMessage: string = '';
  successMessage: string = '';
submitted = false;
userForm!: FormGroup;
passwordsMatchValidator(group: FormGroup): ValidationErrors | null {
  const password = group.get('password')?.value;
  const confirmPassword = group.get('confirmPassword')?.value;
  return password === confirmPassword ? null : { passwordMismatch: true };
}

constructor(private fb: FormBuilder,private authService: AuthService, private router: Router) {
 
}
  showSuccessToast = false;
  showErrorToast = false;
  
  onRegister() {
    this.submitted = true;
    if (this.userForm.valid) {
      this.authService.register(this.userForm.value).subscribe(
        () => {
          this.successMessage = 'Compte créé avec succès ! Vous pouvez maintenant vous connecter.';
          this.showSuccessToast = true;
          this.showErrorToast = false;
          this.userForm.reset();
          this.submitted = false;  
          setTimeout(() => this.showSuccessToast = false, 4000);
        },
        (error:HttpErrorResponse) => {
          this.errorMessage = error.error;
          this.showErrorToast = true;
          this.showSuccessToast = false;
          setTimeout(() => this.showErrorToast = false, 4000);
        }
      );
    } else {
      this.errorMessage = 'Veuillez remplir tous les champs requis.';
      this.showErrorToast = true;
      this.showSuccessToast = false;
      setTimeout(() => this.showErrorToast = false, 4000);
    }
  }
  
}