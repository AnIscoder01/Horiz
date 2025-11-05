import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface RegisterRequest {
  username: string;
  password: string;
  nom: string;
  prenom: string;
  phone: string;
  email: string;
  age: number;
  mchronique: any;
  role: string; 
  imageurl: string;
  cnrps: string;
}

export interface User extends RegisterRequest {
  imageurl: string;
  id: number;
  identifiant:string;
  roles: any[];
}

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private baseUrl = 'http://localhost:8085/admin'; 
  constructor(private http: HttpClient) {}
  private userSubject = new BehaviorSubject<User | null>(null);
    user$ = this.userSubject.asObservable();
  setUser(user: any) {
    this.userSubject.next(user);
  }

  getUser() {
    return this.userSubject.value;
  }
  register(user: RegisterRequest): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, user, { withCredentials:true,responseType: 'text' });
  }

  getAllUsers(page: number = 0, size: number = 5): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/users?page=${page}&size=${size}`,{ withCredentials:true });
  }
    getAllUserspatient(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/userspatient`,{ withCredentials:true });
  }
  getAllUsersmEDECIN(page: number = 0, size: number = 5): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/usersmedecin?page=${page}&size=${size}`,{ withCredentials:true });
  }
  

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.baseUrl}/users/${id}`, { withCredentials:true});
  }

  updateUser(id: number, user: RegisterRequest): Observable<any> {
    return this.http.put(`${this.baseUrl}/users/${id}`, user, { withCredentials:true,responseType: 'text' });
  }
  changePassword(currentPassword: string, newPassword: string) {
    return this.http.post(`${this.baseUrl}/users/change-password`, { currentPassword, newPassword },{withCredentials:true,responseType: 'text' });
  }
  
  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/users/${id}`, { withCredentials:true,responseType: 'text' });
  }

  getCurrentUserEmail(): Observable<string> {
    return this.http.get(`${this.baseUrl}/me`, { responseType: 'text',withCredentials:true });
  }

  
  getUserByEmail(email: string): Observable<User> {
    return this.http.get<User>(`${this.baseUrl}/users/${email}`, { withCredentials:true });
  }
  uploadUserImage(file: File, userId: number) {
    const formData = new FormData();
    formData.append('file', file);
  
    return this.http.post<any>(`http://localhost:8085/images?userId=${userId}`, formData,{withCredentials:true});
  }
  imageFullPath(path: string): Observable<any> {
    return this.http.get<any>(`http://localhost:8085${path}`,{withCredentials:true});
  }
  deleteImage(id: number) {
    return this.http.delete(`http://localhost:8085/images/${id}`,{withCredentials:true});
  }
  
  
}
