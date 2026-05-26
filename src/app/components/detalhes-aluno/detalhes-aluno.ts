import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlunoService } from '../../services/aluno';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-detalhes-aluno',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detalhes-aluno.html',
  styleUrl: './detalhes-aluno.css'
})
export class DetalhesAlunoComponent implements OnInit {

  aluno: any = null;

  constructor(
    private alunoService: AlunoService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const ra = this.route.snapshot.paramMap.get('ra')!;
    this.alunoService.getAluno(ra).subscribe({
      next: (dados: any) => {
        this.aluno = dados;
      },
      error: (erro: any) => {
        console.error('Erro ao carregar aluno', erro);
      }
    });
  }

  verDisciplinas(ra: string): void {
    this.router.navigate(['/disciplinas', ra]);
  }

  voltar(): void {
    this.router.navigate(['/']);
  }
}