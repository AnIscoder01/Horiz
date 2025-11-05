import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { PatientService, User } from '../../../services/api.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterOutlet, CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'] 
})
export class DashboardComponent implements OnInit {
  sidebarOpen: boolean = true;
  user: User | null = null;
loading: boolean = true;
  navItems = [
        { link: '/dashboard/profile', label: 'Profil', icon: 'bi-person-circle', roles: ['ROLE_ADMIN', 'ROLE_MEDECIN', 'ROLE_AGENT'] },
    { link: '/dashboard/contacts', label: 'Contacts', icon: 'bi-people-fill', roles: ['ROLE_ADMIN'] },

    { link: '/dashboard/patients', label: 'Patients', icon: 'bi-people-fill', roles: ['ROLE_ADMIN'] },
    { link: '/dashboard/medecins', label: 'Médecins', icon: 'bi-person-badge-fill', roles: ['ROLE_ADMIN'] },
    { link: '/dashboard/rendezvous', label: 'Rendez-vous', icon: 'bi-calendar-check-fill', roles: ['ROLE_ADMIN'] },
    { link: '/dashboard/prendrendezvous', label: 'Prenez Rendez-vous', icon: 'bi-person-plus-fill', roles: ['ROLE_AGENT'] },
    { link: '/dashboard/ordonance', label: 'Voir Ordonance', icon: 'bi-list', roles: ['ROLE_AGENT'] },
    { link: '/dashboard/rendezvouspatient', label: 'List Rendez-vous', icon: 'bi-list', roles: ['ROLE_AGENT'] },
        { link: '/dashboard/certif', label: 'Certification', icon: 'bi-list', roles: ['ROLE_AGENT'] },

    { link: '/dashboard/medicament', label: 'Voir Rendez-vous', icon: 'bi-eye', roles: ['ROLE_MEDECIN'] },
    { link: '/dashboard/consultation', label: 'Consultation', icon: 'bi-journal-medical', roles: ['ROLE_MEDECIN'] }
  ];
  canViewItem(item: { roles: string[] }): boolean {
    return item.roles.some(role => this.userRoles.includes(role));
  }
  

  constructor(private auth: AuthService, private patientService: PatientService) {}
  userRoles: string[] = [];

  ngOnInit(): void {
   
    this.patientService.user$.subscribe((user) => {
      this.user = user;
      this.userRoles = user?.roles?.map(role => role.name) || [];
      console.log('User updated:', this.userRoles);
    });
    this.patientService.getCurrentUserEmail().subscribe({
      next: (email) => {
        this.patientService.getUserByEmail(email).subscribe({
          next: (user) => {
            this.patientService.setUser(user); 
               setTimeout(() => {
        this.loading = false;
      }, 1000);
          },
          error: () => Swal.fire('Erreur', 'Utilisateur introuvable', 'error')
        });
      },
      error: () => Swal.fire('Erreur', 'Utilisateur non authentifié', 'error')
    });
  }
  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }
  logout(): void {
    this.auth.logout().subscribe(
      () => window.location.href = '/login',
      (error) => console.error('Logout failed', error)
    );
  }
}
