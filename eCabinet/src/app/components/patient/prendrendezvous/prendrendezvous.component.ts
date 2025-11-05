import { Component, OnInit } from '@angular/core';
import { PatientService, User } from '../../../services/api.service';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { ReservationService } from '../../../services/reservation.service';
import { error } from 'console';

@Component({
  selector: 'app-prendrendezvous',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './prendrendezvous.component.html',
  styleUrl: './prendrendezvous.component.css'
})
export class PrendrendezvousComponent implements OnInit {
  medecins: User[] = [];
  currentPage = 0;
  pageSize = 5;
  totalPages = 0;
  selectedMedecin: any = null;
  rdvForm!: FormGroup;
  user: any;
dateForm!: FormGroup;
 availableTimes: string[] = [];
  dateSelected: string = '';
  constructor(
    private patientService: PatientService,
    private fb: FormBuilder,
    private reservationService:ReservationService
  ) {}

  ngOnInit(): void {
    this.initialiserFormulaire();

    this.patientService.getCurrentUserEmail().subscribe({
      next: (email) => {
        this.patientService.getUserByEmail(email).subscribe({
          next: (user) => {
            this.user = user;
            this.rdvForm.patchValue({
              nom: user.nom,
              prenom: user.prenom,
              age: user.age,
              mchronique: user.mchronique
            });
          },
          error: () => Swal.fire('Erreur', 'Utilisateur introuvable', 'error')
        });
      },
      error: () => Swal.fire('Erreur', 'Utilisateur non authentifié', 'error')
    });

    this.loadMedecins();
      this.dateForm = this.fb.group({
      date: ['']
    });
  }
 getAvailableTimes(e:any) {
  console.log();
  
 const selectedDate = e.target.value; 
    if (selectedDate) {
       this.reservationService.getAvailableTimes(this.selectedMedecin.id, selectedDate)
      .subscribe({
        next: (times) => {
          this.availableTimes = times;
        },
        error: () => {
          Swal.fire('Erreur', 'Impossible de récupérer les horaires', 'error');
        }
      });
    } else {
       Swal.fire('Erreur', 'Veuillez sélectionner une date', 'error');
      this.availableTimes = []; 
      return;
    }
  
  }


  initialiserFormulaire(): void {
    this.rdvForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      age: ['', [Validators.required, Validators.min(1)]],
      mchronique: ['', Validators.required],
      symptomes: ['',[Validators.required, Validators.min(10)]],
      date: ['', Validators.required],
      time: ['', Validators.required],
    });
  }

  loadMedecins(): void {
    this.patientService.getAllUsersmEDECIN().subscribe({
      next: (response: any) => {
        this.medecins = response.content || response;
        this.totalPages = response.totalPages || 1;
      },
      error: (err) => {
        console.error('Erreur de chargement des médecins', err);
      }
    });
  }

  prendreRendezVous(medecin: any): void {
    this.selectedMedecin = medecin;
    this.rdvForm.reset();
    
    if (this.user) {
      this.rdvForm.patchValue({
        nom: this.user.nom,
        prenom: this.user.prenom,
        age: this.user.age,
        mchronique: this.user.mchronique
      });
    }
  }

  annulerFormulaire(): void {
    this.selectedMedecin = null;
    this.rdvForm.reset();
    this.availableTimes = [];
  }

  soumettreRendezVous(): void {
    if (this.rdvForm.invalid) return;
 const reservation ={
      time:this.rdvForm.value.time,
      date:this.rdvForm.value.date,
      symptomes:this.rdvForm.value.symptomes

    }
    this.reservationService.createReservation(this.user.id, this.selectedMedecin.id, reservation).subscribe({
      next: (response) => {
        Swal.fire('Succès', 'Rendez-vous pris avec succès', 'success');
        this.rdvForm.reset();
        this.selectedMedecin = null;
      }
    });
  }

  goToPage(page: number) {
    if (page >= 0 && page < this.totalPages) {
      this.currentPage = page;
      this.loadMedecins();
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages - 1) {
      this.currentPage++;
      this.loadMedecins();
    }
  }

  prevPage() {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.loadMedecins();
    }
  }
}
