import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FullCalendarModule } from '@fullcalendar/angular';
import { ReservationService } from '../../../services/reservation.service';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { CalendarOptions, EventClickArg } from '@fullcalendar/core';
import Swal from 'sweetalert2';
import { PatientService } from '../../../services/api.service';
import { finalize, switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-lsitrendezvous',
  standalone: true,
  imports: [CommonModule, FullCalendarModule],
  templateUrl: './lsitrendezvous.component.html',
  styleUrl: './lsitrendezvous.component.css'
})
export class LsitrendezvousComponent implements OnInit {

  rendezvous: any[] = [];
  calendarOptions!: CalendarOptions;
  loading = false;

  constructor(
    private reservationService: ReservationService,
    private patientService: PatientService
  ) {}

  ngOnInit() {
    this.loading = true;

    this.patientService.getCurrentUserEmail()
      .pipe(
        switchMap(email => this.patientService.getUserByEmail(email)),
        switchMap(user => {
          return this.reservationService.getReservationsByUser(user.username);
        }),
        finalize(() => this.loading = false)
      )
      .subscribe({
        next: (rendezvous: any[]) => {
          this.rendezvous = rendezvous;
          this.calendarOptions = this.generateCalendarOptions(rendezvous);
        },
        error: () => Swal.fire('Erreur', 'Impossible de charger les rendez-vous', 'error')
      });
  }

generateCalendarOptions(rendezvous: any[]): CalendarOptions {
  return {
    initialView: 'dayGridMonth',
    editable: false,
    selectable: true,
    selectAllow: this.allowSelection.bind(this),
    plugins: [interactionPlugin, dayGridPlugin],
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek,timeGridDay'
    },
    events: rendezvous.map(r => ({
      id: r.id.toString(),
      title: `Dr. ${r.medecin.nom} - ${r.specialite?.libelle || 'Consultation'}`,
      start: `${r.date}T${r.time}`,
      end: `${r.date}T${this.addOneHour(r.time)}`,
      color: r.specialite?.libelle === 'Cardiologie' ? '#e74c3c' : '#3498db'
    })),
    eventClick: this.onEventClick.bind(this),
    validRange: {
      start: new Date().toISOString().split('T')[0]   
    },
    dayCellClassNames: (arg) => {
      if (arg.date.getDay() === 0) return ['fc-disabled-day'];
      return [];
    },
    dayMaxEventRows: true,
    weekends: true
  };
}


  addOneHour(time: string): string {
    const [hours, minutes] = time.split(':').map(Number);
    const date = new Date();
    date.setHours(hours + 1, minutes);
    return date.toTimeString().slice(0, 5);
  }

  onEventClick(arg: EventClickArg) {
    const event = this.rendezvous.find(r => r.id.toString() === arg.event.id);
    if (!event) return;

    Swal.fire({
      title: `Détail du Rendez-vous`,
      html: `
        <strong>Médecin :</strong> Dr. ${event.medecin.nom} <br/>
        <strong>Symptomes :</strong> ${event.symptomes || 'Non spécifiée'} <br/>
        <strong>Date :</strong> ${event.date} <br/>
        <strong>Heure :</strong> ${event.time}
      `,
      showCancelButton: true,
      confirmButtonText: 'Supprimer',
      cancelButtonText: 'Fermer',
      icon: 'info'
    }).then(result => {
      if (result.isConfirmed) {
        this.deleteRendezvous(event.id);
      }
    });
  }
allowSelection(selectInfo: any): boolean {
  const selectedDate = selectInfo.start;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    selectedDate >= today &&
    selectedDate.getDay() !== 0 
  );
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
