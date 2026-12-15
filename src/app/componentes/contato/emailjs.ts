// Configuração pública do modelo do EmailJS. Nunca inclua uma chave privada aqui.
const emailjs = {
  service_id: '',
  template_id: '',
  user_id: '', // Public Key
};

export const envioDireto = Object.values(emailjs).every(valor => valor.trim().length > 0);

export interface Mensagem {
  nome: string;
  email: string;
  assunto: string;
  mensagem: string;
}

// O destinatário fica fixo no painel do EmailJS. O e-mail do visitante é o Reply-To.
export async function enviarMensagem(dados: Mensagem) {
  const resposta = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...emailjs, template_params: dados }),
    signal: AbortSignal.timeout(15000),
  });
  if (!resposta.ok) throw new Error('Falha no envio da mensagem.');
}

// Permite escrever mesmo quando o serviço ainda não está configurado ou está fora do ar.
export function prepararEmail(destino: string, dados: Mensagem) {
  const corpo = dados.mensagem + '\r\n\r\n' + dados.nome + '\r\n' + dados.email;
  return 'mailto:' + destino + '?subject=' + encodeURIComponent(dados.assunto)
    + '&body=' + encodeURIComponent(corpo);
}
