import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
export interface Reservation {
  id?: number;
  date: string; 
  time: string; 
  symptomes: string;
  

}
export interface User {
  id: number;
  username: string;
  password: string;
  nom: string;
  prenom: string;
  phone: string;
  email: string;
  age: number;
  poid: number;
  role: string; 
  imageurl: string;
  cnrps: string;
}
@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private baseUrl = 'http://localhost:8085/user/reservations';

  constructor(private http: HttpClient) {}

 
  getAllReservations(): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(`${this.baseUrl}`,{withCredentials:true});
  }


  getReservationsByUser(username: string): Observable<Reservation[]> {
    const params = new HttpParams().set('username', username);
    return this.http.get<Reservation[]>(`${this.baseUrl}/byuser`, { params,withCredentials:true });
  }
 getReservationsByUserAndstatus(username: string): Observable<Reservation[]> {
    const params = new HttpParams().set('username', username);
    return this.http.get<Reservation[]>(`${this.baseUrl}/status`, { params,withCredentials:true });
  }

  getReservationById(id: number): Observable<Reservation> {
    return this.http.get<Reservation>(`${this.baseUrl}/${id}`,{withCredentials:true});
  }


  createReservation(idUser: string, idmedecin: number, reservation: any): Observable<any> {
    const params = new HttpParams()
      .set('idUser', idUser)
      .set('idmedecin', idmedecin.toString());

    return this.http.post<any>(`${this.baseUrl}`, reservation, { params,withCredentials:true });
  }

 
  getAvailableTimes(idSalle: number, dateSelected: string): Observable<string[]> {
    const params = new HttpParams()
      .set('idmedecin', idSalle)
      .set('dateSelected', dateSelected);

    return this.http.get<string[]>(`${this.baseUrl}/available-times`, { params,withCredentials:true });
  }

 
  updateReservation(id: number, reservation: Reservation): Observable<Reservation> {
    return this.http.put<Reservation>(`${this.baseUrl}/${id}`, reservation,{withCredentials:true});
  }

 
  deleteReservation(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`,{withCredentials:true});
  }
  updateReservationStatus(id: number, status: string) {
  return this.http.patch(`${this.baseUrl}/${id}/status`, { status },{withCredentials:true});
}

}
