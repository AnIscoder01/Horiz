import { Component } from '@angular/core';
import Swal from 'sweetalert2';
import { FormBuilder, FormsModule } from '@angular/forms';
import { ReservationService } from '../../../services/reservation.service';
import { PatientService } from '../../../services/api.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-listrendezvous',
  imports: [CommonModule, FormsModule],
  templateUrl: './listrendezvous.component.html',
  styleUrl: './listrendezvous.component.css',
})
export class ListrendezvousComponent {
  user: any;
  rendezvousList: any[] = [];
  loading = false;
  selectedStatus: string = '';
  constructor(
    private rendezService: ReservationService,
    private patientService: PatientService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.patientService.getCurrentUserEmail().subscribe({
      next: (email) => {
        this.patientService.getUserByEmail(email).subscribe({
          next: (user: any) => {
            this.user = user;
            console.log(user);

            this.rendezService
              .getReservationsByUser(this.user.username)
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
          },
          error: () => Swal.fire('Erreur', 'Utilisateur introuvable', 'error'),
        });
      },
      error: () => Swal.fire('Erreur', 'Utilisateur non authentifié', 'error'),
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
