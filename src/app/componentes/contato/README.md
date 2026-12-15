# Envio do formulário de contato

Sem configuração, o botão de envio abre o aplicativo de e-mail com o destinatário, assunto e mensagem preenchidos. O visitante confirma o envio no aplicativo.

## Ativar o envio direto

1. Conecte sua conta de e-mail em [Email Services](https://dashboard.emailjs.com/admin) e crie um modelo no [EmailJS](https://dashboard.emailjs.com/admin/templates).
2. No campo **To Email**, use seu endereço fixo. Em **Reply To**, use `{{email}}`. Mantenha o remetente padrão do serviço.
3. Configure o assunto como `[Portfólio] {{assunto}}` e o corpo com o exemplo abaixo.
4. Preencha `service_id`, `template_id` e `user_id` (Public Key) em [emailjs.ts](emailjs.ts). Esses dados ficam visíveis no navegador. Nunca inclua uma chave privada ou senha.
5. Compile o projeto com `npm run build` e publique a nova versão. Confira o recebimento de uma mensagem e o endereço de resposta.

```text
Mensagem de {{nome}} <{{email}}>

{{mensagem}}
```

O componente usa a [API de envio](https://www.emailjs.com/docs/rest-api/send/) com [variáveis do modelo](https://www.emailjs.com/docs/user-guide/dynamic-variables-templates/). Em caso de erro, o formulário preserva os dados e oferece um link para abrir o rascunho no aplicativo de e-mail.
