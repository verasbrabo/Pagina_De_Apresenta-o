import { Component } from '@angular/core';
import { Fase } from '../../conteudo';
import { Retrato } from '../retrato';

interface Projeto {
  titulo: string;
  arte: Fase['arte'];
  url?: string;
}

// Preencha o título e a URL de cada projeto. As artes atuais são provisórias.
const listaDeProjetos: Projeto[] = [
  { titulo: 'Projeto 1', arte: 'guardiao' },
  { titulo: 'Projeto 2', arte: 'caranguejo' },
  { titulo: 'Projeto 3', arte: 'prototipo' },
  { titulo: 'Projeto 4', arte: 'mecanico' },
];

@Component({
  selector: 'app-projetos',
  imports: [Retrato],
  template: `
    <div class="console projetos-console">
      <div class="projetos-grade">
        @for (item of projetos; track $index) {
          <article class="stage projeto-cartao">
            <canvas [appRetrato]="item.sprite" aria-hidden="true"></canvas>
            <h3>{{ item.titulo }}</h3>
            @if (item.url; as url) {
              <a [href]="url" [attr.aria-label]="'Abrir ' + item.titulo">Abrir projeto</a>
            }
          </article>
        }
      </div>
    </div>
  `,
  styleUrl: './projetos.css',
})
export class Projetos {
  protected readonly projetos = listaDeProjetos.map(projeto => ({
    ...projeto,
    sprite: { arte: projeto.arte, retratoAproximado: true },
  }));
}
