import { createServer } from 'node:http';
import { configurado, enviar } from './emailjs.mjs';

// A lista de campos é fechada. O navegador não escolhe modelo, conta ou destinatário.
function validar(dados) {
  const limites = { nome: 80, email: 254, assunto: 120, mensagem: 2000 };
  const campos = {};
  for (const [campo, limite] of Object.entries(limites)) {
    const valor = dados?.[campo];
    if (typeof valor !== 'string' || !valor.trim() || valor.length > limite) return null;
    if (campo !== 'mensagem' && /[\r\n]/.test(valor)) return null;
    campos[campo] = valor.trim();
  }
  return /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(campos.email) ? campos : null;
}

// A Vercel pode entregar o JSON pronto. O servidor local recebe um fluxo de bytes.
async function lerCorpo(req) {
  if (req.body !== undefined) return req.body;
  const partes = [];
  let tamanho = 0;
  for await (const parte of req) {
    tamanho += parte.length;
    if (tamanho > 16384) throw new RangeError();
    partes.push(parte);
  }
  return JSON.parse(Buffer.concat(partes).toString('utf8'));
}

// Reutiliza a mesma validação localmente e na função da Vercel.
export function criarHandler(entregar = enviar, ativo = configurado) {
  let proximoEnvio = 0;
  return async (req, res) => {
    const responder = status => res.writeHead(status, { 'Cache-Control': 'no-store' }).end();
    if (req.url.split('?')[0] !== '/api/contato') return responder(404);
    if (req.method !== 'POST') return responder(405);
    if (req.headers['sec-fetch-site'] === 'cross-site') return responder(403);
    if (req.headers.origin && !['http://', 'https://'].some(p => req.headers.origin === p + req.headers.host)) {
      return responder(403);
    }
    if (req.headers['content-type']?.split(';')[0].trim() !== 'application/json') return responder(415);
    if (!ativo) return responder(503);

    let dados;
    try {
      if (Number(req.headers['content-length']) > 16384) return responder(413);
      dados = validar(await lerCorpo(req));
    } catch (erro) {
      return responder(erro instanceof RangeError ? 413 : 400);
    }
    if (!dados) return responder(400);
    if (Date.now() < proximoEnvio) return responder(429);
    proximoEnvio = Date.now() + 2000;
    try {
      return responder(await entregar(dados) ? 204 : 502);
    } catch {
      return responder(502);
    }
  };
}

export function criarServidor() {
  return createServer(criarHandler());
}

if (import.meta.main) {
  criarServidor().listen(Number(process.env.PORT ?? 4300), '127.0.0.1');
}
