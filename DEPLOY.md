# 🚀 Guia de Deploy — Exercício de Game Design

## O que você vai precisar
- Conta no **GitHub** (gratuita) → github.com
- Conta na **Vercel** (gratuita) → vercel.com
- Conta no **Resend** (gratuita) → resend.com

Tempo estimado: **10–15 minutos**

---

## PASSO 1 — Criar conta e chave de API no Resend

O Resend é o serviço que vai enviar os e-mails. É gratuito até 3.000 e-mails/mês.

1. Acesse **resend.com** e crie uma conta
2. No painel, vá em **API Keys** → **Create API Key**
3. Dê um nome (ex: `game-design`) e clique em **Add**
4. **Copie a chave** — ela começa com `re_...` — você vai precisar dela no Passo 3

> ⚠️ Por padrão, o Resend só envia para o seu próprio e-mail cadastrado enquanto você não verificar um domínio. Para testes, isso já funciona.

---

## PASSO 2 — Subir o código no GitHub

1. Acesse **github.com** e crie um novo repositório
   - Clique em **New repository**
   - Nome: `exercicio-game-design` (ou qualquer nome)
   - Deixe como **Public** ou **Private** (ambos funcionam)
   - Clique em **Create repository**

2. No seu computador, abra o terminal dentro da pasta `game-design-app` e rode:

```bash
git init
git add .
git commit -m "primeiro commit"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
git push -u origin main
```

> Substitua `SEU_USUARIO` e `SEU_REPOSITORIO` pelos seus dados do GitHub.

---

## PASSO 3 — Fazer o deploy na Vercel

1. Acesse **vercel.com** e faça login com sua conta do GitHub
2. Clique em **Add New... → Project**
3. Encontre o repositório `exercicio-game-design` e clique em **Import**
4. Na tela de configuração, **antes de clicar em Deploy**, vá em **Environment Variables** e adicione:

| Nome | Valor |
|------|-------|
| `RESEND_API_KEY` | `re_sua_chave_aqui` |
| `INSTRUCTOR_EMAIL` | `seu@email.com` (e-mail do professor) |
| `FROM_EMAIL` | `onboarding@resend.dev` |

5. Clique em **Deploy** e aguarde ~2 minutos
6. Pronto! A Vercel vai gerar uma URL tipo `exercicio-game-design.vercel.app`

---

## PASSO 4 — Testar

1. Acesse a URL gerada pela Vercel
2. Preencha o formulário até o final
3. Clique em **enviar exercício**
4. Verifique o e-mail cadastrado no Resend (pode cair no spam na primeira vez)

---

## Configuração com domínio próprio (opcional)

Se quiser usar um e-mail remetente personalizado (ex: `exercicios@seudominio.com`):

1. No Resend, vá em **Domains** → **Add Domain**
2. Siga as instruções para verificar seu domínio (adicionar registros DNS)
3. Depois de verificado, atualize a variável `FROM_EMAIL` na Vercel:
   - Vercel → seu projeto → **Settings → Environment Variables**
   - Edite `FROM_EMAIL` para: `Game Design <exercicios@seudominio.com>`
   - Vá em **Deployments** e clique em **Redeploy**

---

## Dúvidas frequentes

**Os alunos precisam de conta para responder?**
Não. O formulário é público, sem login.

**Posso receber as respostas de todos os alunos?**
Sim. Basta ter o `INSTRUCTOR_EMAIL` configurado — você receberá uma cópia de cada envio.

**O formulário tem prazo?**
Não por padrão. Se quiser adicionar prazo, entre em contato para ajustar o código.

**Posso personalizar as perguntas?**
Sim. As perguntas ficam no arquivo `app/page.js`, no array `SECTIONS`.
