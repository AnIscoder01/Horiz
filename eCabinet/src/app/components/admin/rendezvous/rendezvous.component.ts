import { Component, OnInit } from '@angular/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { CalendarOptions, EventClickArg } from '@fullcalendar/core';
import Swal from 'sweetalert2';
import { FullCalendarModule } from '@fullcalendar/angular';
import { CommonModule } from '@angular/common';
import { ReservationService } from '../../../services/reservation.service';
import { PatientService } from '../../../services/api.service';
import { finalize, switchMap } from 'rxjs';
@Component({
  selector: 'app-rendezvous',
  imports: [CommonModule, FullCalendarModule],
  templateUrl: './rendezvous.component.html',
  styleUrl: './rendezvous.component.css'
})
export class RendezvousComponent implements OnInit {

  rendezvous: any[] = [];
  loading = false;

  constructor(
    private reservationService: ReservationService,
    private patientService: PatientService
  ) {}

  ngOnInit() {
    this.loading = true;

    this.reservationService.getAllReservations().pipe(
      finalize(() => {
        this.loading = false; 
      })
    ).subscribe({
      next: (rendezvous: any[]) => {
        console.log(rendezvous); 
        this.rendezvous = rendezvous;
      },
      error: () => Swal.fire('Erreur', 'Impossible de charger les rendez-vous', 'error')
    });
  }

  addOneHour(time: string): string {
    const [hours, minutes] = time.split(':').map(Number);
    const date = new Date();
    date.setHours(hours + 1, minutes);
    return date.toTimeString().slice(0, 5);
  }

  deleteRendezvous(id: number) {
    this.reservationService.deleteReservation(id).subscribe({
      next: () => {
        Swal.fire('Supprimé', 'Le rendez-vous a été supprimé.', 'success');
        this.rendezvous = this.rendezvous.filter(r => r.id !== id);
      },
      error: () => Swal.fire('Erreur', 'Échec de la suppression', 'error')
    });
  }
}