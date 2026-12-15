import { Component, signal } from '@angular/core';
import { perfil } from '../../perfil';
import { enviarMensagem, envioDireto, prepararEmail } from './emailjs';

// Formulário de contato e links profissionais. Preserva o texto se o envio falhar.
@Component({
  selector: 'app-contato',
  templateUrl: './contato.html',
  styleUrl: './contato.css',
})
export class Contato {
  protected readonly perfil = perfil;
  protected readonly envioDireto = envioDireto;
  protected readonly estado = signal<'inicial' | 'enviando' | 'enviada' | 'rascunho' | 'erro'>('inicial');
  protected readonly alternativa = signal('');

  protected editar(evento: Event) {
    const campo = evento.target as HTMLInputElement | HTMLTextAreaElement;
    campo.setCustomValidity(campo.value && !campo.value.trim() ? 'Preencha este campo com texto.' : '');
    this.estado.set('inicial');
    this.alternativa.set('');
  }

  protected async enviar(evento: SubmitEvent) {
    evento.preventDefault();
    if (this.estado() === 'enviando') return;

    const formulario = evento.currentTarget as HTMLFormElement;
    const campos = new FormData(formulario);
    const ler = (campo: string) => String(campos.get(campo) ?? '').trim();
    const dados = { nome: ler('nome'), email: ler('email'), assunto: ler('assunto'), mensagem: ler('mensagem') };
    const rascunho = prepararEmail(perfil.email, dados);
    if (!this.envioDireto) {
      this.estado.set('rascunho');
      window.location.href = rascunho;
      return;
    }

    this.estado.set('enviando');
    try {
      await enviarMensagem(dados);
      formulario.reset();
      this.estado.set('enviada');
    } catch {
      this.alternativa.set(rascunho);
      this.estado.set('erro');
    }
  }
}
