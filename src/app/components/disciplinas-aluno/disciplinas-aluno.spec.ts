import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DisciplinasAluno } from './disciplinas-aluno';

describe('DisciplinasAluno', () => {
  let component: DisciplinasAluno;
  let fixture: ComponentFixture<DisciplinasAluno>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DisciplinasAluno],
    }).compileComponents();

    fixture = TestBed.createComponent(DisciplinasAluno);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
