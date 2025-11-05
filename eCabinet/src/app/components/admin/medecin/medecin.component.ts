import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { PatientService, RegisterRequest, User } from '../../../services/api.service';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-medecin',
  imports: [ReactiveFormsModule, CommonModule,FormsModule],
  templateUrl: './medecin.component.html',
  styleUrl: './medecin.component.css'
})
export class MedecinComponent implements OnInit {
  userForm: FormGroup;
  users: User[] = [];
  editingUserId: number | null = null;
  showForm = false;
  searchText: string = '';
  currentPage: number = 0;
pageSize: number = 5;
totalPages: number = 0;
  
  filteredUsers(): User[] {
    if (!this.searchText) {
      return this.users;
    }
  
    const lowerSearch = this.searchText.toLowerCase();
  
    return this.users.filter(user =>
      user.nom.toLowerCase().includes(lowerSearch) ||
      user.prenom.toLowerCase().includes(lowerSearch) ||
      user.username.toLowerCase().includes(lowerSearch)
    );
  }
  
  constructor(private fb: FormBuilder, private patientService: PatientService) {
    this.userForm = this.fb.group({
      nom: ['', [Validators.required, Validators.pattern(/^[A-Za-z]+$/)]],  
      prenom: ['', [Validators.required, Validators.pattern(/^[A-Za-z]+$/)]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]], 
      username: ['', [Validators.required, Validators.email]], 
      password: ['', [Validators.required, Validators.minLength(6)]], 
    
      role: ['ROLE_MEDECIN', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.patientService.getAllUsersmEDECIN(this.currentPage, this.pageSize).subscribe({
      next: (response) => {
        this.users = response.content;
        this.totalPages = response.totalPages;
      },
      error: (error) => {
        console.error(error);
        Swal.fire('Erreur', 'Impossible de charger les utilisateurs', 'error');
      }
    });
  }
  
  goToPage(page: number) {
    if (page >= 0 && page < this.totalPages) {
      this.currentPage = page;
      this.loadUsers();
    }
  }
  
  nextPage() {
    if (this.currentPage < this.totalPages - 1) {
      this.currentPage++;
      this.loadUsers();
    }
  }
  
  prevPage() {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.loadUsers();
    }
  }
  

  submitForm() {
    const formValue: RegisterRequest = this.userForm.value;

    if (this.editingUserId) {
      this.patientService.updateUser(this.editingUserId, formValue).subscribe({
        next: () => {
          this.resetForm();
          this.loadUsers();
          Swal.fire('Succès', 'Utilisateur mis à jour avec succès', 'success');
        },
        error: () => {
          Swal.fire('Erreur', 'Échec de la mise à jour', 'error');
        }
      });
    } else {
      this.patientService.register(formValue).subscribe({
        next: () => {
          this.resetForm();
          this.loadUsers();
          Swal.fire('Succès', 'Utilisateur ajouté avec succès', 'success');
        },
        error: (error:HttpErrorResponse) => {
          Swal.fire('Erreur', error.error, 'error');
        }
      });
    }
  }

  editUser(user: User) {
    this.editingUserId = user.id;
    this.showForm = true;
    this.userForm.patchValue({ ...user, role: user.roles[0]?.name || 'ROLE_MEDECIN' });
    this.userForm.get('password')?.clearValidators(); 
    this.userForm.get('password')?.updateValueAndValidity();
  }

  deleteUser(id: number) {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: 'Cette action est irréversible !',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then(result => {
      if (result.isConfirmed) {
        this.patientService.deleteUser(id).subscribe({
          next: () => {
            this.loadUsers();
            Swal.fire('Supprimé !', 'Utilisateur supprimé avec succès.', 'success');
          },
          error: () => {
            Swal.fire('Erreur', 'Échec de la suppression', 'error');
          }
        });
      }
    });
  }

  resetForm() {
    this.userForm.reset({ role: 'ROLE_MEDECIN' });
    this.editingUserId = null;
    this.userForm.get('password')?.setValidators(Validators.required);
    this.userForm.get('password')?.updateValueAndValidity();
  }
}
