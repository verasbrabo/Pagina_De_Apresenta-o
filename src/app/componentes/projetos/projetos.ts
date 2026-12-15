import { Component } from '@angular/core';
import { perfil } from '../../perfil';
import { catalogo } from './catalogo';

// Expõe os quatro repositórios em uma grade com a moldura metálica do seletor.
@Component({
  selector: 'app-projetos',
  templateUrl: './projetos.html',
  styleUrl: './projetos.css',
})
export class Projetos {
  protected readonly projetos = catalogo;
  protected readonly github = perfil.github;
}
