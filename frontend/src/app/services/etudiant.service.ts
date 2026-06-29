import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Etudiant, CreateEtudiantRequest } from '../models/etudiant.model';

interface PaginatedResponse<T> {
  data: T[];
  nextCursor: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class EtudiantService {
  private apiUrl = `${environment.apiUrl}/etudiants`;

  constructor(private http: HttpClient) {}

  getAll(cursor?: string, limit: number = 20): Observable<PaginatedResponse<Etudiant>> {
    let params: any = { limit };
    if (cursor) params.cursor = cursor;
    return this.http.get<PaginatedResponse<Etudiant>>(this.apiUrl, { params });
  }

  getByMatricule(matricule: string): Observable<Etudiant> {
    return this.http.get<Etudiant>(`${this.apiUrl}/${matricule}`);
  }

  search(query: string): Observable<Etudiant[]> {
    return this.http.get<Etudiant[]>(`${this.apiUrl}/search`, { params: { q: query } });
  }

  create(data: CreateEtudiantRequest): Observable<Etudiant> {
    return this.http.post<Etudiant>(this.apiUrl, data);
  }

  update(matricule: string, data: Partial<CreateEtudiantRequest>): Observable<Etudiant> {
    return this.http.patch<Etudiant>(`${this.apiUrl}/${matricule}`, data);
  }
}
