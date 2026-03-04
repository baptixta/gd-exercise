# 🚀 Guia de Deploy — Exercício de Game Design

## O que você vai precisar
- Conta no **GitHub** (gratuita) → github.com
- Conta na **Vercel** (gratuita) → vercel.com

Tempo estimado: **5–10 minutos**

---

## PASSO 1 — Subir o código no GitHub

1. Acesse **github.com** e crie um novo repositório
   - Clique em **New repository**
   - Nome: `exercicio-game-design`
   - Clique em **Create repository**

2. No seu computador, abra o terminal dentro da pasta `game-design-app` e rode:

```bash
git init
git add .
git commit -m "primeiro commit"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/exercicio-game-design.git
git push -u origin main
```

> Substitua `SEU_USUARIO` pelo seu usuário do GitHub.

---

## PASSO 2 — Fazer o deploy na Vercel

1. Acesse **vercel.com** e faça login com sua conta do GitHub
2. Clique em **Add New... → Project**
3. Encontre o repositório `exercicio-game-design` e clique em **Import**
4. Clique em **Deploy** — não precisa configurar nenhuma variável de ambiente
5. Aguarde ~2 minutos

Pronto! A Vercel vai gerar uma URL tipo:
`exercicio-game-design.vercel.app`

Compartilhe essa URL com seus alunos.

---

## Como funciona para o aluno

1. Acessa a URL no browser
2. Digita o nome e responde as 8 seções do exercício
3. Clica em **"baixar respostas"**
4. Um arquivo `.txt` é baixado automaticamente
5. O aluno abre em qualquer editor — Bloco de Notas, TextEdit, VS Code...

Nenhum cadastro, nenhum e-mail, nenhuma conta necessária.

---

## Dúvidas

**Posso usar meu próprio domínio?**
Sim. Na Vercel: Settings → Domains → Add.

**Posso personalizar as perguntas?**
Sim. As perguntas ficam em `app/page.js`, no array `SECTIONS`.

**O link fica no ar para sempre?**
O plano gratuito da Vercel não tem prazo — o app fica no ar indefinidamente.
