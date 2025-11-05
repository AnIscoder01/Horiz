import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ConsultationService } from '../../../services/consultation.service';
import { PatientService } from '../../../services/api.service';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-certification',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  standalone: true,
  templateUrl: './certification.component.html',
  styleUrl: './certification.component.css'
})
export class CertificationComponent implements OnInit {
  consultations: any[] = [];
  user: any;
  currentPage: number = 0;
pageSize: number = 6;
totalPages: number = 0;
  constructor(
    private fb: FormBuilder,
    private consultationService: ConsultationService,
    private patientService: PatientService
  ) {}

  ngOnInit(): void {
    this.patientService.getCurrentUserEmail().subscribe({
      next: (email) => {
        this.patientService.getUserByEmail(email).subscribe({
          next: (user: any) => {
            this.user = user;
             this.getConsultationsByUser();
          },
          error: () => Swal.fire('Erreur', 'Utilisateur introuvable', 'error')
        });
      },
      error: () => Swal.fire('Erreur', 'Utilisateur non authentifié', 'error')
    });
   
  }

getConsultationsByUser(): void {
  this.consultationService.getConsultationsBypatient(this.user.username, this.currentPage, this.pageSize).subscribe((data: any) => {
    this.consultations = data.content; 
    this.totalPages = data.totalPages;
    this.currentPage = data.number;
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
}
