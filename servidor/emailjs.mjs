import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { parseEnv } from 'node:util';

// Apenas o processo Node lê a configuração. O Angular não importa este módulo.
function lerConfiguracao() {
  const arquivo = join(homedir(), '.config', 'portfolio-caua', 'emailjs.env');
  let local = {};
  try {
    if (!process.env.VERCEL) local = parseEnv(readFileSync(arquivo, 'utf8'));
  } catch (erro) {
    if (erro.code !== 'ENOENT') throw erro;
  }
  const valor = chave => (process.env[chave] ?? local[chave])?.trim();
  return {
    service_id: valor('EMAILJS_SERVICE_ID'),
    template_id: valor('EMAILJS_TEMPLATE_ID'),
    user_id: valor('EMAILJS_PUBLIC_KEY'),
    accessToken: valor('EMAILJS_PRIVATE_KEY') || undefined,
  };
}

const config = lerConfiguracao();
export const configurado = Boolean(config.service_id && config.template_id && config.user_id);

// Compatível com os campos em português e com o modelo padrão de contato do EmailJS.
export async function enviar({ nome, email, assunto, mensagem }) {
  if (!configurado) return false;
  const parametros = {
    nome, email, assunto, mensagem,
    name: nome, from_name: nome, reply_to: email, title: assunto, subject: assunto,
    message: mensagem, time: new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }),
  };
  const resposta = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    redirect: 'error',
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(12000),
    body: JSON.stringify({ ...config, template_params: parametros }),
  });
  if (!resposta.ok) {
    // Registra só a categoria do erro. Nunca repassa o corpo da resposta ao cliente.
    const erro = await resposta.text();
    const motivo = /non.browser|server.side/i.test(erro) ? 'Envio por servidor desabilitado'
      : /private key|accessToken/i.test(erro) ? 'Verifique a chave privada no servidor'
      : /recipient/i.test(erro) ? 'Verifique o destinatário do modelo'
      : /gmail|authentication|grant|oauth/i.test(erro) ? 'Verifique a conexão do serviço de e-mail'
      : /template/i.test(erro) ? 'Verifique o modelo'
      : /public key/i.test(erro) ? 'Verifique a chave pública'
      : /service/i.test(erro) ? 'Verifique o serviço' : 'Envio recusado';
    console.error('EmailJS', resposta.status, motivo);
    return false;
  }
  return true;
}
