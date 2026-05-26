import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AlunoService {

  private apiUrl = '/api';

  constructor(private http: HttpClient) {}

  getAlunos(): Observable<any> {
    return this.http.get(`${this.apiUrl}/alunos`);
  }

  getAluno(ra: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/alunos/${ra}`);
  }

  getDisciplinas(ra: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/alunos/${ra}/disciplinas`);
  }

  updateAluno(ra: string, dados: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/alunos/${ra}`, dados);
  }
}