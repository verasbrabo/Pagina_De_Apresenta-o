export interface Mensagem {
  nome: string;
  email: string;
  assunto: string;
  mensagem: string;
}

// Somente os campos digitados saem do navegador. A API confirma o envio com HTTP 204.
export async function enviarMensagem(dados: Mensagem) {
  const resposta = await fetch('/api/contato', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
    signal: AbortSignal.timeout(15000),
    redirect: 'error',
  });
  if (resposta.status !== 204) throw new Error('Envio não confirmado.');
}

// Permite escrever mesmo quando o serviço ainda não está configurado ou está fora do ar.
export function prepararEmail(destino: string, dados: Mensagem) {
  const corpo = dados.mensagem + '\r\n\r\n' + dados.nome + '\r\n' + dados.email;
  return 'mailto:' + destino + '?subject=' + encodeURIComponent(dados.assunto)
    + '&body=' + encodeURIComponent(corpo);
}
