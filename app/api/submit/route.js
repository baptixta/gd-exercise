import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

const SECTION_LABELS = {
  o_que: 'O QUE (tipo de jogo)',
  quem: 'QUEM (personagem/jogador)',
  onde: 'ONDE (cenário)',
  quando: 'QUANDO (contexto)',
  por_que: 'POR QUÊ (objetivo)',
  quantos: 'QUANTOS JOGADORES',
  como: 'COMO (plataforma/controle)',
  mecanica_principal: 'MECÂNICA PRINCIPAL',
  mecanicas_secundarias: 'MECÂNICAS SECUNDÁRIAS',
  vitoria: 'CONDIÇÃO DE VITÓRIA',
  derrota: 'CONDIÇÃO DE DERROTA',
  pode: 'O QUE O JOGADOR PODE FAZER',
  nao_pode: 'O QUE NÃO PODE FAZER',
  pontuacao: 'SISTEMA DE PONTUAÇÃO',
  dinamica_principal: 'DINÂMICA PRINCIPAL ESPERADA',
  dinamica_secundaria: 'DINÂMICA SECUNDÁRIA',
  por_que_surge: 'POR QUE ESSA DINÂMICA SURGE?',
  e_se: 'E SE O JOGADOR TIVESSE QUE...',
  desafio: 'DESCRIÇÃO DO DESAFIO COMPLETO',
  interessante: 'O QUE TORNA ESSE DESAFIO INTERESSANTE?',
  tema: 'TEMA (o que o jogo quer comunicar?)',
  contexto: 'CONTEXTO / HISTÓRIA EM UMA FRASE',
  ferramentas: 'FERRAMENTAS NARRATIVAS QUE USARIA',
  como_descobre: 'COMO O JOGADOR DESCOBRE A HISTÓRIA?',
  plataforma: 'PLATAFORMA ALVO',
  controle: 'TIPO DE CONTROLE',
  hud: 'O QUE VAI APARECER NA HUD/INTERFACE?',
  principio_ui: 'UM PRINCÍPIO DE UI QUE VOCÊ VAI SEGUIR',
  diferencial: 'QUAL É O DIFERENCIAL DO SEU JOGO?',
  dificil: 'QUAL FOI O ELEMENTO MAIS DIFÍCIL DE DEFINIR?',
}

const SECTIONS_ORDER = [
  { title: '🎮 PARTE 1 — CONCEITO BASE / GAMEPLAY (5W3H)', keys: ['o_que','quem','onde','quando','por_que','quantos','como'] },
  { title: '⚙️ PARTE 2 — MECÂNICAS', keys: ['mecanica_principal','mecanicas_secundarias'] },
  { title: '📋 PARTE 2 — REGRAS', keys: ['vitoria','derrota','pode','nao_pode','pontuacao'] },
  { title: '🌀 PARTE 3 — DINÂMICAS', keys: ['dinamica_principal','dinamica_secundaria','por_que_surge'] },
  { title: '🧩 PARTE 3 — PUZZLE / DESAFIO', keys: ['e_se','desafio','interessante'] },
  { title: '📖 PARTE 4 — NARRATIVA', keys: ['tema','contexto','ferramentas','como_descobre'] },
  { title: '🖥️ PARTE 4 — UI & CONTROLE', keys: ['plataforma','controle','hud','principio_ui'] },
  { title: '✦ REFLEXÃO FINAL', keys: ['diferencial','dificil'] },
]

function buildHtml(name, answers) {
  const rows = SECTIONS_ORDER.map(section => {
    const fields = section.keys.map(key => {
      const val = answers[key] || '<em style="color:#aaa">não respondido</em>'
      return `
        <tr>
          <td style="padding:10px 16px;font-family:monospace;font-size:11px;letter-spacing:1px;color:#888;vertical-align:top;white-space:nowrap;width:220px;border-bottom:1px solid #f0f0f0;">${SECTION_LABELS[key] || key}</td>
          <td style="padding:10px 16px;font-size:15px;color:#1a1a1a;vertical-align:top;border-bottom:1px solid #f0f0f0;line-height:1.6;">${val.replace(/\n/g,'<br/>')}</td>
        </tr>`
    }).join('')

    return `
      <tr>
        <td colspan="2" style="padding:24px 16px 8px;background:#f8f8f8;">
          <strong style="font-family:monospace;font-size:12px;letter-spacing:2px;color:#333;">${section.title}</strong>
        </td>
      </tr>
      ${fields}
    `
  }).join('')

  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"/></head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:'Helvetica Neue',Arial,sans-serif;">
  <div style="max-width:700px;margin:40px auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 20px rgba(0,0,0,0.08);">
    
    <!-- Header -->
    <div style="background:#0A0A0F;padding:40px 32px;">
      <p style="margin:0 0 8px;font-family:monospace;font-size:11px;letter-spacing:3px;color:#00FF88;">EXERCÍCIO DE GAME DESIGN</p>
      <h1 style="margin:0;font-size:32px;font-weight:800;color:#F0EDE8;letter-spacing:-1px;">Do Conceito ao Jogo</h1>
      <p style="margin:16px 0 0;color:rgba(240,237,232,0.5);font-size:14px;">Respondido por <strong style="color:#F0EDE8;">${name}</strong></p>
    </div>

    <!-- Table -->
    <table style="width:100%;border-collapse:collapse;">
      ${rows}
    </table>

    <!-- Footer -->
    <div style="padding:24px 32px;background:#f8f8f8;border-top:1px solid #eee;">
      <p style="margin:0;font-family:monospace;font-size:12px;color:#aaa;font-style:italic;">
        ✦ Um bom jogo nasce de uma mecânica forte. Se você consegue imaginar 10 situações divertidas usando a sua mecânica principal, você está no caminho certo.
      </p>
    </div>
  </div>
</body>
</html>`
}

export async function POST(request) {
  try {
    const { name, email, answers } = await request.json()

    if (!name || !email) {
      return Response.json({ error: 'Nome e e-mail são obrigatórios.' }, { status: 400 })
    }

    if (!process.env.RESEND_API_KEY) {
      return Response.json({ error: 'Serviço de e-mail não configurado.' }, { status: 500 })
    }

    const html = buildHtml(name, answers)

    const TO_EMAIL = process.env.INSTRUCTOR_EMAIL || email

    // Send to student
    await resend.emails.send({
      from: process.env.FROM_EMAIL || 'Game Design <onboarding@resend.dev>',
      to: [email],
      subject: `✦ Seu exercício de Game Design — ${name}`,
      html,
    })

    // Send copy to instructor if configured
    if (process.env.INSTRUCTOR_EMAIL && process.env.INSTRUCTOR_EMAIL !== email) {
      await resend.emails.send({
        from: process.env.FROM_EMAIL || 'Game Design <onboarding@resend.dev>',
        to: [process.env.INSTRUCTOR_EMAIL],
        subject: `[Game Design] Nova resposta de ${name}`,
        html,
      })
    }

    return Response.json({ ok: true })
  } catch (err) {
    console.error(err)
    return Response.json({ error: err.message || 'Erro interno.' }, { status: 500 })
  }
}
