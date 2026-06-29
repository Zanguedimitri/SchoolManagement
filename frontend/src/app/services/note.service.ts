import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Note, CreateNoteRequest, ReleveNotes } from '../models/note.model';

@Injectable({
  providedIn: 'root'
})
export class NoteService {
  private apiUrl = `${environment.apiUrl}/notes`;

  constructor(private http: HttpClient) {}

  getByEtudiant(matricule: string, codeModule?: string): Observable<Note[]> {
    let params: any = {};
    if (codeModule) params.module = codeModule;
    return this.http.get<Note[]>(`${this.apiUrl}/etudiant/${matricule}`, { params });
  }

  getByModule(codeModule: string): Observable<Note[]> {
    return this.http.get<Note[]>(`${this.apiUrl}/module/${codeModule}`);
  }

  create(data: CreateNoteRequest): Observable<Note> {
    return this.http.post<Note>(this.apiUrl, data);
  }

  createBatch(notes: CreateNoteRequest[]): Observable<Note[]> {
    return this.http.post<Note[]>(`${this.apiUrl}/batch`, notes);
  }

  getReleve(matricule: string): Observable<ReleveNotes[]> {
    return this.http.get<ReleveNotes[]>(`${this.apiUrl}/releve/${matricule}`);
  }
}
