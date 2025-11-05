import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = `http://localhost:8085/auth`;

  constructor(private http: HttpClient) {}

  login(username: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, username,{ withCredentials: true });
  }

  logout(): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/logout`, {}, { responseType: 'text' as 'json' , withCredentials: true });
  }

  register(userData: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/register`, userData, {responseType: 'text' as 'json', withCredentials: true });
  }

  getUserEmail(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/me`,{ withCredentials: true });
  }

  refreshToken(refreshToken: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/refresh`, { refreshToken },{ withCredentials: true });
  }
}
