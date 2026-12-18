import { once } from 'node:events';
import { criarServidor } from './contato.mjs';

// O Angular CLI inicia a API na máquina local e encaminha apenas a rota de contato.
const api = criarServidor().listen(0, '127.0.0.1');
await once(api, 'listening');
api.unref();

export default {
  '/api/contato': { target: 'http://127.0.0.1:' + api.address().port, changeOrigin: false },
};
