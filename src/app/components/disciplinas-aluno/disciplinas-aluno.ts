import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlunoService } from '../../services/aluno';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-disciplinas-aluno',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './disciplinas-aluno.html',
  styleUrl: './disciplinas-aluno.css'
})
export class DisciplinasAlunoComponent implements OnInit {

  disciplinas: any[] = [];
  ra: string = '';

  constructor(
    private alunoService: AlunoService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.ra = this.route.snapshot.paramMap.get('ra')!;
    this.alunoService.getDisciplinas(this.ra).subscribe({
      next: (dados: any) => {
        this.disciplinas = dados;
      },
      error: (erro: any) => {
        console.error('Erro ao carregar disciplinas', erro);
      }
    });
  }

  voltar(): void {
    this.router.navigate(['/detalhes', this.ra]);
  }
}