import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
export interface Consultation {
  id: number;
  maladie: string;
  ordonnance: string;
  certification: string; 
}

@Injectable({
  providedIn: 'root'
})
export class ConsultationService {

  private apiUrl = 'http://localhost:8085/consultations';

  constructor(private http: HttpClient) { }

  getAllConsultations(): Observable<Consultation[]> {
    return this.http.get<Consultation[]>(`${this.apiUrl}`,{ withCredentials: true });
  }

  getConsultationsBymedecin(email: string,page: number = 0, size: number = 5): Observable<Consultation[]> {
    return this.http.get<Consultation[]>(`${this.apiUrl}/user/${email}?page=${page}&size=${size}`, { withCredentials: true });
  }
    getConsultationsBypatient(email: string,page: number = 0, size: number = 5): Observable<Consultation[]> {
    return this.http.get<Consultation[]>(`${this.apiUrl}/userpatient/${email}?page=${page}&size=${size}`, { withCredentials: true });
  }


  createConsultation(consultation: any, email: string,emailmed:any,idrdv:any): Observable<Consultation> {
    return this.http.post<Consultation>(`${this.apiUrl}/create/${email}/${emailmed}/${idrdv}`, consultation, { withCredentials: true });
  }
  updateConsultation(consultation: any, id: any): Observable<Consultation> {
    return this.http.put<Consultation>(`${this.apiUrl}/update/${id}`, consultation, { withCredentials: true });
  }
  getCertification(id: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/${id}/certification`, { responseType: 'blob' ,withCredentials: true});
  }
    getOrdonance(id: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/${id}/ordonance`, { responseType: 'blob' ,withCredentials: true});
  }
}
