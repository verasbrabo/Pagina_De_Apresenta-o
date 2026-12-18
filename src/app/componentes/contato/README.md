# Envio pelo servidor

O Angular envia apenas os quatro campos do formulário para `POST /api/contato`. O servidor Node lê a configuração e chama a [API do EmailJS](https://www.emailjs.com/docs/rest-api/send/). O navegador só mostra a confirmação após receber HTTP 204. Em caso de falha, preserva o texto e oferece um rascunho no aplicativo de e-mail.

## Execução local

Use Node 24 e execute `npm start` ou `ng serve`. O proxy inicia a API local automaticamente. Reinicie o comando depois de mudar a configuração do servidor.

Os dados ficam em `~/.config/portfolio-caua/emailjs.env` com permissão 600 ou nas variáveis de ambiente do servidor. As variáveis são `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID` e `EMAILJS_PUBLIC_KEY`. Se a conta exigir autenticação adicional, use `EMAILJS_PRIVATE_KEY` apenas no servidor. Mantenha as credenciais fora do repositório, dos arquivos públicos e das configurações de compilação do Angular.

## Configuração da conta

Habilite chamadas de servidor em [Segurança do EmailJS](https://dashboard.emailjs.com/admin/account/security), conforme o [guia para Node.js](https://github.com/emailjs-com/emailjs-nodejs). No [modelo de e-mail](https://dashboard.emailjs.com/admin/templates), use seu endereço fixo em **To Email** e `{{email}}` em **Reply To**. Para o assunto, use `[Portfólio] {{assunto}}`. Use o exemplo abaixo no corpo da mensagem.

```text
Mensagem de {{nome}} <{{email}}>

{{mensagem}}
```

## Hospedagem

A Vercel publica a interface de `dist/portal/browser` e executa `api/contato.mjs` em `/api/contato`. Cadastre as quatro variáveis como segredos no ambiente de produção da Vercel. Depois de alterar um segredo, faça uma nova implantação. A versão na Vercel não lê o arquivo local de credenciais.

O build estático contém somente a interface. Execute `node servidor/contato.mjs` em um servidor Node separado do diretório público. No mesmo domínio do site, encaminhe `/api/contato` para `127.0.0.1:4300` (ou a porta definida em `PORT`), preservando o cabeçalho Host. Configure as variáveis no ambiente privado da hospedagem.
