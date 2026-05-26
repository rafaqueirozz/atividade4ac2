import { Routes } from '@angular/router';
import { ListaAlunosComponent } from './components/lista-alunos/lista-alunos';
import { DetalhesAlunoComponent } from './components/detalhes-aluno/detalhes-aluno';
import { DisciplinasAlunoComponent } from './components/disciplinas-aluno/disciplinas-aluno';
import { EditarAlunoComponent } from './components/editar-aluno/editar-aluno';

export const routes: Routes = [
    { path: '', component: ListaAlunosComponent },
    { path: 'detalhes/:ra', component: DetalhesAlunoComponent },
    { path: 'disciplinas/:ra', component: DisciplinasAlunoComponent },
    { path: 'editar/:ra', component: EditarAlunoComponent }
];