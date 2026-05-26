import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlunoService } from '../../services/aluno';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-editar-aluno',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './editar-aluno.html',
  styleUrl: './editar-aluno.css'
})
export class EditarAlunoComponent implements OnInit {

  aluno: any = null;
  mensagem: string = '';
  erro: boolean = false;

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

  salvar(): void {
    this.alunoService.updateAluno(this.aluno.ra, this.aluno).subscribe({
      next: () => {
        this.erro = false;
        this.mensagem = 'Aluno atualizado com sucesso!';
      },
      error: (erro: any) => {
        this.erro = true;
        this.mensagem = 'Erro ao atualizar aluno!';
        console.error(erro);
      }
    });
  }

  voltar(): void {
    this.router.navigate(['/']);
  }
}