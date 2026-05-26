import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlunoService } from '../../services/aluno';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-alunos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-alunos.html',
  styleUrl: './lista-alunos.css'
})
export class ListaAlunosComponent implements OnInit {

  alunos: any[] = [];

  constructor(private alunoService: AlunoService, private router: Router) {}

  ngOnInit(): void {
    this.alunoService.getAlunos().subscribe({
      next: (dados: any) => {
        this.alunos = dados;
      },
      error: (erro: any) => {
        console.error('Erro ao carregar alunos', erro);
      }
    });
  }

  verDetalhes(ra: string): void {
    this.router.navigate(['/detalhes', ra]);
  }

  editarAluno(ra: string): void {
    this.router.navigate(['/editar', ra]);
  }
}