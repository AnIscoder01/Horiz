import { Component, OnInit } from '@angular/core';
import { PatientService, User } from '../../../services/api.service';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-profile',
  imports: [CommonModule,FormsModule,ReactiveFormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {

passwordForm!: FormGroup;

  user!: any ;

  constructor(private patientService: PatientService,private fb: FormBuilder) {}

  ngOnInit(): void {
 
    this.patientService.getCurrentUserEmail().subscribe({
      next: (email) => {
        this.patientService.getUserByEmail(email).subscribe({
          next: (user) => {this.user = user
            console.log(user);
            
          },
          error: () => Swal.fire('Erreur', 'Utilisateur introuvable', 'error')
        });
      },
      error: () => Swal.fire('Erreur', 'Utilisateur non authentifié', 'error')
    });
    this.passwordForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
    }, { validators: this.passwordMatchValidator });
  }
  selectedFile: File | null = null;

load(){
  this.patientService.getCurrentUserEmail().subscribe({
    next: (email) => {
      this.patientService.getUserByEmail(email).subscribe({
        next: (user) => {this.user = user
          this.patientService.setUser(this.user);
          
        },
        error: () => Swal.fire('Erreur', 'Utilisateur introuvable', 'error')
      });
    },
    error: () => Swal.fire('Erreur', 'Utilisateur non authentifié', 'error')
  });
}

imagePreview: string | ArrayBuffer | null = null;

onImageSelected(event: Event) {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files[0]) {
    this.selectedFile = input.files[0];

    const reader = new FileReader();
    reader.onload = () => {
      this.imagePreview = reader.result;
    };
    reader.readAsDataURL(this.selectedFile);
  }
}

uploadImage() {
  if (!this.selectedFile || !this.user?.id) return;

  this.patientService.uploadUserImage(this.selectedFile, this.user.id).subscribe({
    next: (image) => {
      Swal.fire('Succès', 'Image mise à jour avec succès', 'success');
      this.selectedFile=null
      this.load()
     

    },
    error: (err) => {
      console.log(err);
      
      Swal.fire('Erreur', 'Impossible de mettre à jour l\'image', 'error');
    }
  });
}

passwordMatchValidator(form: FormGroup) {
  return form.get('newPassword')?.value === form.get('confirmPassword')?.value
    ? null : { mismatch: true };
}

changePassword() {
  if (this.passwordForm.invalid) return;

  const { currentPassword, newPassword } = this.passwordForm.value;
  this.patientService.changePassword(currentPassword, newPassword).subscribe({
    next: () => {Swal.fire('Succès', 'Mot de passe changé', 'success')
      this.passwordForm.reset();
      this.load()
    },
    error: () => Swal.fire('Erreur', 'Échec du changement de mot de passe', 'error')
  });
}
deleteProfileImage(imageId: number) {
  this.patientService.deleteImage(imageId).subscribe({
    next: () => {
    
      if (this.user && this.user.imageurl) {
        this.user.imageurl = null; 
        this.selectedFile=null
        this.patientService.setUser(this.user);
      }
      Swal.fire('Succès', 'Image supprimée avec succès.', 'success');
    },
    error: () => {
      Swal.fire('Erreur', 'Échec de la suppression de l’image', 'error');
    }
  });
}

}
