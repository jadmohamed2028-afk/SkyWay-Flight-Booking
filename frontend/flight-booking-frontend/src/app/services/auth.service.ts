
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8080/api/admin/check';

  constructor(private http: HttpClient) { }

  login(username: string, password: string): Observable<string> {

    const token = btoa(username + ':' + password);

    const headers = new HttpHeaders({
      'Authorization': 'Basic ' + token
    });

    return this.http.get(this.apiUrl, {
      headers,
      responseType: 'text'
    }).pipe(
      tap(() => {
        sessionStorage.setItem('adminToken', token);
      })
    );
  }

  isLoggedIn(): boolean {
    return !!sessionStorage.getItem('adminToken');
  }

  logout(): void {
    sessionStorage.removeItem('adminToken');
  }

  getToken(): string | null {
    return sessionStorage.getItem('adminToken');
  }
}
