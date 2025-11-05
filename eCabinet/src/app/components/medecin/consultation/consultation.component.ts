import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { ReservationService } from '../../../services/reservation.service';
import { PatientService } from '../../../services/api.service';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {  ConsultationService } from '../../../services/consultation.service';

@Component({
  selector: 'app-consultation',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  standalone: true,
  templateUrl: './consultation.component.html',
  styleUrl: './consultation.component.css'
})
export class ConsultationComponent implements OnInit {
  consultations: any[] = [];
  patients: any[] = [];
  rdvForm!: FormGroup;
  selectedPatient!: any;
  afficherFormulaire: boolean = false;
  modificationForm!: FormGroup;
  consultationEnCours: any;
  user: any;
  currentPage: number = 0;
pageSize: number = 6;
totalPages: number = 0;
  constructor(
    private fb: FormBuilder,
    private consultationService: ConsultationService,
    private patientService: PatientService,
    private rendezService: ReservationService,
  ) {}
   

  ngOnInit(): void {
    this.patientService.getCurrentUserEmail().subscribe({
      next: (email) => {
        this.patientService.getUserByEmail(email).subscribe({
          next: (user: any) => {
            this.user = user;
             this.getConsultationsByUser();
             this.getPatients();
             this.getrendezvous()
          },
          error: () => Swal.fire('Erreur', 'Utilisateur introuvable', 'error')
        });
      },
      error: () => Swal.fire('Erreur', 'Utilisateur non authentifié', 'error')
    });

    this.rdvForm = this.fb.group({
      nom: [{ value: '', disabled: true }, [Validators.required, Validators.minLength(2)]],
      prenom: [{ value: '', disabled: true }, [Validators.required, Validators.minLength(2)]],
      age: [{ value: '', disabled: true }, [Validators.required, Validators.min(1), Validators.max(120)]],
      mchronique: [{ value: '', disabled: true }, Validators.required],
      ordonnance: ['', [Validators.required, Validators.minLength(10)]],
      repos: ['', [Validators.required, Validators.min(1), Validators.max(120)]],
      maladie: ['', [Validators.required, Validators.minLength(10)]],
    });

    this.modificationForm = this.fb.group({
      maladie: [''],
      ordonnance: [''],
    });

   
  }

  getPatients(): void {
    this.patientService.getAllUserspatient().subscribe({
      next: (data: any[]) => {
        this.patients = data;
      },
      error: () => Swal.fire('Erreur', 'Impossible de charger les patients', 'error')
    });
  }



  ouvrirModal(consultation: any) {
    this.consultationEnCours = consultation;
    this.modificationForm.patchValue({
      maladie: consultation.maladie,
      ordonnance: consultation.ordonnance
    });

    const modal = new (window as any).bootstrap.Modal(document.getElementById('modifierModal')!);
    modal.show();
  }

  validerModification() {
    const updated = this.modificationForm.value;
    const consultation = {
      id: this.consultationEnCours.id,
      maladie: updated.maladie,
      ordonnance: updated.ordonnance,
    };

    this.consultationService.updateConsultation(consultation, this.consultationEnCours.id).subscribe({
      next: () => {
        this.getConsultationsByUser();
        const modal = (window as any).bootstrap.Modal.getInstance(document.getElementById('modifierModal')!);
        modal?.hide();
        Swal.fire('Succès', 'Consultation modifiée avec succès', 'success');
      },
      error: () => Swal.fire('Erreur', 'Erreur lors de la modification', 'error')
    });
  }





getConsultationsByUser(): void {
  this.consultationService.getConsultationsBymedecin(this.user.username, this.currentPage, this.pageSize).subscribe((data: any) => {
    this.consultations = data.content; 
    console.log(this.consultations);
    
    this.totalPages = data.totalPages;
    this.currentPage = data.number;
  });
}
afficherConsultations: boolean = true;
afficherRendezvous: boolean = false;

afficherConsultationSection() {
  this.afficherConsultations = true;
  this.afficherRendezvous = false;
}

afficherRendezvousSection() {
  this.afficherConsultations = false;
  this.afficherRendezvous = true;
}


  createConsultation(): void {
    const consultation = {
      ordonnance: this.rdvForm.value.ordonnance,
      maladie: this.rdvForm.value.maladie,
      repos:this.rdvForm.value.repos
    };
    this.consultationService.createConsultation(consultation, this.selectedPatient.username, this.user.username,this.idrdv).subscribe({
      next: (data) => {
        this.consultations.push(data);
        this.rdvForm.reset();
        this.selectedPatient = null;
        this.getrendezvous()
        this.idrdv=null
        Swal.fire('Succès', 'Consultation ajoutée avec succès', 'success');
      },
      error: () => Swal.fire('Erreur', 'Échec de la création de la consultation', 'error')
    });
  }
  downloadOrdonance(id: number): void {
    this.consultationService.getOrdonance(id).subscribe({
      next: (data) => {
        const blob = new Blob([data], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Ordonance_${id}.pdf`;
        a.click();
      },
      error: () => Swal.fire('Erreur', 'Échec du téléchargement du Ordonance', 'error')
    });
  }
  downloadCertification(id: number): void {
    this.consultationService.getCertification(id).subscribe({
      next: (data) => {
        const blob = new Blob([data], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Certification_${id}.pdf`;
        a.click();
      },
      error: () => Swal.fire('Erreur', 'Échec du téléchargement du certificat', 'error')
    });
  }
  idrdv:any
  toggleFormulaire(rdv:any) {
    console.log(rdv);
    
    this.idrdv=rdv.id
    this.afficherFormulaire = !this.afficherFormulaire;
      if (this.idrdv) {
      this.selectedPatient = rdv.user;
      this.rdvForm.patchValue({
        nom: rdv.user.nom,
        prenom: rdv.user.prenom,
        age: rdv.user.age,
        mchronique: rdv.user.mchronique,
      });
    }
  }

  annulerFormulaire() {
    this.afficherFormulaire = false;
    this.rdvForm.reset();
  }
   goToPage(page: number) {
    if (page >= 0 && page < this.totalPages) {
      this.currentPage = page;
      this.getConsultationsByUser();
    }
  }
  
  nextPage() {
    if (this.currentPage < this.totalPages - 1) {
      this.currentPage++;
      this.getConsultationsByUser();
    }
  }
  
  prevPage() {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.getConsultationsByUser();
    }
  }

    rendezvousList: any[] = [];
    loading = false;
    selectedStatus: string = '';
  
  
    getrendezvous(){
          this.rendezService
                .getReservationsByUserAndstatus(this.user.username)
                .subscribe({
                  next: (rendezvous) => {
                    this.rendezvousList = rendezvous;
                    console.log(rendezvous);
                  },
                  error: () =>
                    Swal.fire(
                      'Erreur',
                      'Impossible de charger les rendez-vous',
                      'error'
                    ),
                });
    }
    filteredRendezvous() {
      if (!this.selectedStatus) return this.rendezvousList;
      return this.rendezvousList.filter((r) => r.status === this.selectedStatus);
    }
    updateStatus(rdv: any) {
      this.rendezService.updateReservationStatus(rdv.id, rdv.status).subscribe({
        next: () => Swal.fire('Succès', 'Statut mis à jour', 'success'),
        error: () => Swal.fire('Erreur', 'Échec de la mise à jour', 'error'),
      });
    }
    selectedRdv: any = {};
  
  openEditModal(rdv: any) {
    this.selectedRdv = { ...rdv }; 
    const modal = new (window as any).bootstrap.Modal(
      document.getElementById('editModal')
    );
    modal.show();
  }
  
  saveChanges() {
    this.rendezService
      .updateReservation(this.selectedRdv.id, this.selectedRdv)
      .subscribe({
        next: () => {
          Swal.fire('Succès', 'Rendez-vous mis à jour', 'success');
          const index = this.rendezvousList.findIndex(r => r.id === this.selectedRdv.id);
          if (index !== -1) {
            this.rendezvousList[index] = { ...this.selectedRdv };
          }
       
        },
        error: () => Swal.fire('Erreur', 'Échec de la mise à jour', 'error'),
      });
  }
}
