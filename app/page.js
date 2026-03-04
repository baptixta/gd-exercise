'use client'
import { useState } from 'react'

const SECTIONS = [
  { id: 'meta', isIntro: true },
  {
    id: 'gameplay',
    part: 'PARTE 1 — CONCEITO BASE',
    title: 'GAMEPLAY',
    subtitle: 'O que é o seu jogo?',
    description: 'Use o framework 5W3H para definir o jogo. Seja direto e objetivo.',
    color: '#00FF88',
    fields: [
      { key: 'o_que', label: 'O QUE', hint: 'Tipo de jogo (infinite runner, puzzle, RPG...)' },
      { key: 'quem', label: 'QUEM', hint: 'Personagem ou jogador' },
      { key: 'onde', label: 'ONDE', hint: 'Cenário ou ambiente' },
      { key: 'quando', label: 'QUANDO', hint: 'Contexto de tempo ou situação' },
      { key: 'por_que', label: 'POR QUÊ', hint: 'Objetivo principal do jogador' },
      { key: 'quantos', label: 'QUANTOS JOGADORES', hint: 'Solo, co-op, multiplayer...' },
      { key: 'como', label: 'COMO', hint: 'Plataforma e controle' },
    ]
  },
  {
    id: 'mecanicas',
    part: 'PARTE 2 — MECÂNICAS & REGRAS',
    title: 'MECÂNICAS',
    subtitle: 'O que o jogador pode fazer?',
    description: 'Liste as ações básicas do jogo. Ex: pular, atirar, coletar, construir...',
    color: '#FF6B35',
    fields: [
      { key: 'mecanica_principal', label: 'MECÂNICA PRINCIPAL', hint: 'A ação central do jogo', tall: true },
      { key: 'mecanicas_secundarias', label: 'MECÂNICAS SECUNDÁRIAS', hint: 'Outras ações disponíveis', tall: true },
    ]
  },
  {
    id: 'regras',
    title: 'REGRAS',
    subtitle: 'O que define como o jogo funciona?',
    description: 'Descreva as condições mais importantes do seu jogo.',
    color: '#FF6B35',
    fields: [
      { key: 'vitoria', label: 'CONDIÇÃO DE VITÓRIA', hint: 'O que define que o jogador ganhou?' },
      { key: 'derrota', label: 'CONDIÇÃO DE DERROTA', hint: 'O que define que o jogador perdeu?' },
      { key: 'pode', label: 'O QUE O JOGADOR PODE FAZER', hint: 'Ações permitidas' },
      { key: 'nao_pode', label: 'O QUE NÃO PODE FAZER', hint: 'Restrições e proibições' },
      { key: 'pontuacao', label: 'SISTEMA DE PONTUAÇÃO', hint: 'Como o jogador acumula pontos (se houver)' },
    ]
  },
  {
    id: 'dinamicas',
    part: 'PARTE 3 — DINÂMICA & DESAFIO',
    title: 'DINÂMICAS',
    subtitle: 'O que emerge do jogo?',
    description: 'Dinâmicas são comportamentos que surgem quando o jogador interage com as mecânicas. Ex: blefar, camperar, explorar, cooperar...',
    color: '#A78BFA',
    fields: [
      { key: 'dinamica_principal', label: 'DINÂMICA PRINCIPAL ESPERADA', hint: 'O comportamento mais comum dos jogadores', tall: true },
      { key: 'dinamica_secundaria', label: 'DINÂMICA SECUNDÁRIA', hint: 'Outros comportamentos emergentes (se houver)', tall: true },
      { key: 'por_que_surge', label: 'POR QUE ESSA DINÂMICA SURGE?', hint: 'Explique a relação entre mecânica e comportamento', tall: true },
    ]
  },
  {
    id: 'puzzle',
    title: 'PUZZLE / DESAFIO',
    subtitle: 'Como o jogo desafia o jogador?',
    description: "Crie um desafio concreto usando a técnica do 'E se...?' — combine mecânicas para gerar situações interessantes.",
    color: '#A78BFA',
    fields: [
      { key: 'e_se', label: 'E SE O JOGADOR TIVESSE QUE...', hint: 'Complete a frase com uma situação inusitada' },
      { key: 'desafio', label: 'DESCRIÇÃO DO DESAFIO COMPLETO', hint: 'Descreva como o desafio funciona na prática', tall: true },
      { key: 'interessante', label: 'O QUE TORNA ESSE DESAFIO INTERESSANTE?', hint: 'Por que isso seria divertido ou instigante?', tall: true },
    ]
  },
  {
    id: 'narrativa',
    part: 'PARTE 4 — NARRATIVA & INTERFACE',
    title: 'NARRATIVA',
    subtitle: 'Qual é a história do seu jogo?',
    description: 'Defina o tema e como a narrativa vai acontecer dentro do jogo.',
    color: '#38BDF8',
    fields: [
      { key: 'tema', label: 'TEMA', hint: 'O que o jogo quer comunicar? Com o que ele está preocupado?' },
      { key: 'contexto', label: 'CONTEXTO / HISTÓRIA EM UMA FRASE', hint: 'O pitch narrativo do jogo' },
      { key: 'ferramentas', label: 'FERRAMENTAS NARRATIVAS QUE USARIA', hint: 'Diálogo, narrador, cutscene, audio log...' },
      { key: 'como_descobre', label: 'COMO O JOGADOR DESCOBRE A HISTÓRIA?', hint: 'De forma ativa, passiva, explorando o mundo...' },
    ]
  },
  {
    id: 'ui',
    title: 'UI & CONTROLE',
    subtitle: 'Como o jogador interage?',
    description: 'Pense na interface que aparece na tela e em como o jogador vai controlar o jogo.',
    color: '#38BDF8',
    fields: [
      { key: 'plataforma', label: 'PLATAFORMA ALVO', hint: 'Mobile, PC, console, cross-platform...' },
      { key: 'controle', label: 'TIPO DE CONTROLE', hint: 'Toque, teclado, analógico, giroscópio...' },
      { key: 'hud', label: 'O QUE VAI APARECER NA HUD/INTERFACE?', hint: 'Barra de vida, mapa, inventário, pontuação...', tall: true },
      { key: 'principio_ui', label: 'UM PRINCÍPIO DE UI QUE VOCÊ VAI SEGUIR', hint: 'Ex: "menos é mais", "tudo visível na tela"' },
    ]
  },
  {
    id: 'reflexao',
    part: 'REFLEXÃO FINAL',
    isReflexao: true,
    color: '#FFD700',
    fields: [
      { key: 'diferencial', label: 'QUAL É O DIFERENCIAL DO SEU JOGO?', hint: 'Em uma frase: o que o distingue de jogos do mesmo gênero?', tall: true },
      { key: 'dificil', label: 'QUAL FOI O ELEMENTO MAIS DIFÍCIL DE DEFINIR?', hint: 'E por que foi difícil?', tall: true },
    ]
  }
]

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
  tema: 'TEMA',
  contexto: 'CONTEXTO / HISTÓRIA',
  ferramentas: 'FERRAMENTAS NARRATIVAS',
  como_descobre: 'COMO O JOGADOR DESCOBRE A HISTÓRIA?',
  plataforma: 'PLATAFORMA ALVO',
  controle: 'TIPO DE CONTROLE',
  hud: 'HUD / INTERFACE',
  principio_ui: 'PRINCÍPIO DE UI',
  diferencial: 'DIFERENCIAL DO JOGO',
  dificil: 'ELEMENTO MAIS DIFÍCIL DE DEFINIR',
}

const SECTIONS_ORDER = [
  { title: 'GAMEPLAY (5W3H)', keys: ['o_que','quem','onde','quando','por_que','quantos','como'] },
  { title: 'MECÂNICAS', keys: ['mecanica_principal','mecanicas_secundarias'] },
  { title: 'REGRAS', keys: ['vitoria','derrota','pode','nao_pode','pontuacao'] },
  { title: 'DINÂMICAS', keys: ['dinamica_principal','dinamica_secundaria','por_que_surge'] },
  { title: 'PUZZLE / DESAFIO', keys: ['e_se','desafio','interessante'] },
  { title: 'NARRATIVA', keys: ['tema','contexto','ferramentas','como_descobre'] },
  { title: 'UI & CONTROLE', keys: ['plataforma','controle','hud','principio_ui'] },
  { title: 'REFLEXÃO FINAL', keys: ['diferencial','dificil'] },
]

function buildTextContent(name, answers) {
  const date = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })
  let txt = `EXERCÍCIO DE GAME DESIGN — Do Conceito ao Jogo\n`
  txt += `${'='.repeat(52)}\n`
  txt += `Aluno: ${name}\n`
  txt += `Data:  ${date}\n`

  SECTIONS_ORDER.forEach(section => {
    txt += `\n\n── ${section.title} ${'─'.repeat(Math.max(0, 42 - section.title.length))}\n`
    section.keys.forEach(key => {
      const val = answers[key]?.trim() || '(não respondido)'
      txt += `\n${SECTION_LABELS[key]}\n${val}\n`
    })
  })

  txt += `\n\n${'='.repeat(52)}\n`
  txt += `✦ Um bom jogo nasce de uma mecânica forte.\n`
  txt += `Se você consegue imaginar 10 situações divertidas\n`
  txt += `com sua mecânica principal, está no caminho certo.\n`
  return txt
}

function downloadTxt(name, answers) {
  const content = buildTextContent(name, answers)
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  const slug = name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-')
  a.download = `exercicio-game-design-${slug}.txt`
  a.click()
  URL.revokeObjectURL(url)
}

const TOTAL_STEPS = SECTIONS.length

export default function Page() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [name, setName] = useState('')
  const [done, setDone] = useState(false)

  const section = SECTIONS[step]
  const progress = step / (TOTAL_STEPS - 1)

  function updateField(key, val) {
    setAnswers(prev => ({ ...prev, [key]: val }))
  }

  function handleFinish() {
    downloadTxt(name, answers)
    setDone(true)
  }

  function canAdvance() {
    if (section.isIntro) return name.trim().length > 1
    return true
  }

  if (done) return <SuccessScreen name={name} onDownloadAgain={() => downloadTxt(name, answers)} />

  return (
    <div style={s.root}>
      <div style={s.noise} />

      <div style={s.progressBar}>
        <div style={{ ...s.progressFill, width: `${progress * 100}%` }} />
      </div>

      <div style={s.stepCounter}>
        <span style={s.mono}>{String(step + 1).padStart(2, '0')}</span>
        <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: 11 }}>/</span>
        <span style={s.mono}>{String(TOTAL_STEPS).padStart(2, '0')}</span>
      </div>

      <main style={s.main}>
        {section.isIntro
          ? <IntroSection name={name} setName={setName} onEnter={() => canAdvance() && setStep(1)} />
          : section.isReflexao
          ? <ReflexaoSection section={section} answers={answers} updateField={updateField} />
          : <FormSection section={section} answers={answers} updateField={updateField} />
        }
      </main>

      <nav style={s.nav}>
        {step > 0 && (
          <button style={s.btnBack} onClick={() => setStep(p => p - 1)}>← voltar</button>
        )}
        <div style={{ flex: 1 }} />
        {step < TOTAL_STEPS - 1 ? (
          <button
            style={{ ...s.btnNext, opacity: canAdvance() ? 1 : 0.3, cursor: canAdvance() ? 'pointer' : 'not-allowed' }}
            disabled={!canAdvance()}
            onClick={() => setStep(p => p + 1)}
          >
            {step === 0 ? 'começar →' : 'próximo →'}
          </button>
        ) : (
          <button style={s.btnFinish} onClick={handleFinish}>
            baixar respostas ↓
          </button>
        )}
      </nav>
    </div>
  )
}

function IntroSection({ name, setName, onEnter }) {
  return (
    <div style={s.wrap}>
      <div style={s.badge}>⏱ 25 minutos</div>
      <h1 style={s.introTitle}>
        Exercício de<br />
        <em style={{ fontStyle: 'italic', color: '#00FF88' }}>Game Design</em>
      </h1>
      <p style={s.introDesc}>
        Você vai criar o esboço de um jogo original aplicando os conceitos estudados.
        Não existe resposta certa — o objetivo é{' '}
        <strong style={{ color: '#F0EDE8' }}>pensar como um game designer</strong>.
        Ao final, você baixa suas respostas como um arquivo de texto.
      </p>
      <label style={s.label}>SEU NOME</label>
      <input
        style={s.input}
        value={name}
        onChange={e => setName(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && onEnter()}
        placeholder="Como você se chama?"
        autoFocus
      />
    </div>
  )
}

function FormSection({ section, answers, updateField }) {
  return (
    <div style={s.wrap}>
      {section.part && <div style={s.partTag}>{section.part}</div>}
      <div style={{ marginBottom: 8 }}>
        <span style={{ ...s.accentLabel, color: section.color }}>{section.title}</span>
        <h2 style={s.sectionTitle}>{section.subtitle}</h2>
      </div>
      <p style={s.desc}>{section.description}</p>
      <div style={s.fields}>
        {section.fields.map(f => (
          <div key={f.key} style={s.fieldGroup}>
            <label style={{ ...s.fieldLabel, color: section.color }}>{f.label}</label>
            {f.tall
              ? <textarea style={s.textarea} value={answers[f.key] || ''} onChange={e => updateField(f.key, e.target.value)} placeholder={f.hint} rows={4} />
              : <input style={s.input} value={answers[f.key] || ''} onChange={e => updateField(f.key, e.target.value)} placeholder={f.hint} />
            }
          </div>
        ))}
      </div>
    </div>
  )
}

function ReflexaoSection({ section, answers, updateField }) {
  return (
    <div style={s.wrap}>
      <div style={s.partTag}>{section.part}</div>
      <p style={{ ...s.desc, fontSize: 16, color: 'rgba(240,237,232,0.6)' }}>
        Você chegou até aqui — olhe para tudo que criou e reflita.
      </p>
      <div style={s.fields}>
        {section.fields.map(f => (
          <div key={f.key} style={s.fieldGroup}>
            <label style={{ ...s.fieldLabel, color: '#FFD700' }}>{f.label}</label>
            <textarea style={s.textarea} value={answers[f.key] || ''} onChange={e => updateField(f.key, e.target.value)} placeholder={f.hint} rows={5} />
          </div>
        ))}
      </div>
      <div style={s.dica}>
        <span style={{ color: '#FFD700', fontSize: 18, flexShrink: 0, marginTop: 2 }}>✦</span>
        <p style={s.dicaText}>
          Um bom jogo nasce de uma mecânica forte. Se você consegue imaginar 10 situações
          divertidas com sua mecânica principal, está no caminho certo.
        </p>
      </div>
    </div>
  )
}

function SuccessScreen({ name, onDownloadAgain }) {
  return (
    <div style={{ ...s.root, alignItems: 'center', justifyContent: 'center' }}>
      <div style={s.noise} />
      <div style={{ textAlign: 'center', maxWidth: 460, padding: 32, position: 'relative', zIndex: 1 }}>
        <div style={{ fontSize: 52, color: '#00FF88', marginBottom: 24, fontFamily: 'Syne, sans-serif' }}>✦</div>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 44, letterSpacing: -2, color: '#F0EDE8', margin: '0 0 16px' }}>
          Exercício salvo!
        </h1>
        <p style={{ fontSize: 16, lineHeight: 1.75, color: 'rgba(240,237,232,0.6)', margin: '0 0 8px' }}>
          O arquivo <strong style={{ color: '#F0EDE8' }}>.txt</strong> com suas respostas foi baixado.
        </p>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.3)', fontFamily: 'DM Mono, monospace', margin: '0 0 32px' }}>
          Abra em qualquer editor de texto — Bloco de Notas, TextEdit, VS Code...
        </p>
        <button style={{ ...s.btnFinish, fontSize: 14, padding: '12px 24px' }} onClick={onDownloadAgain}>
          baixar novamente ↓
        </button>
      </div>
    </div>
  )
}

// ── Styles ──────────────────────────────────────────────

const s = {
  root: {
    minHeight: '100vh', background: '#0A0A0F', color: '#F0EDE8',
    fontFamily: "'DM Sans', sans-serif",
    display: 'flex', flexDirection: 'column',
    position: 'relative', overflowX: 'hidden',
  },
  noise: {
    position: 'fixed', inset: 0,
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
    opacity: 0.7, pointerEvents: 'none', zIndex: 0,
  },
  progressBar: {
    position: 'fixed', top: 0, left: 0, right: 0, height: 3,
    background: 'rgba(255,255,255,0.07)', zIndex: 100,
  },
  progressFill: {
    height: '100%', background: 'linear-gradient(90deg, #00FF88, #38BDF8)',
    transition: 'width 0.5s cubic-bezier(0.4,0,0.2,1)',
  },
  stepCounter: {
    position: 'fixed', top: 20, right: 24,
    display: 'flex', alignItems: 'center', gap: 4, zIndex: 100,
  },
  mono: { fontFamily: "'DM Mono', monospace", fontSize: 12, color: 'rgba(255,255,255,0.35)', letterSpacing: 1 },
  main: {
    flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '80px 24px 120px', position: 'relative', zIndex: 1,
  },
  nav: {
    position: 'fixed', bottom: 0, left: 0, right: 0,
    display: 'flex', alignItems: 'center', padding: '16px 32px 28px',
    background: 'linear-gradient(to top, #0A0A0F 55%, transparent)',
    zIndex: 100, gap: 12,
  },
  btnBack: {
    background: 'transparent', border: '1px solid rgba(255,255,255,0.1)',
    color: 'rgba(255,255,255,0.45)', padding: '10px 20px', borderRadius: 8,
    cursor: 'pointer', fontFamily: "'DM Mono', monospace", fontSize: 13, letterSpacing: 0.5,
  },
  btnNext: {
    background: '#F0EDE8', border: 'none', color: '#0A0A0F',
    padding: '12px 28px', borderRadius: 8, cursor: 'pointer',
    fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15,
    transition: 'opacity 0.2s',
  },
  btnFinish: {
    background: 'linear-gradient(135deg, #00FF88, #38BDF8)',
    border: 'none', color: '#0A0A0F', padding: '14px 32px', borderRadius: 8,
    cursor: 'pointer', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 15,
  },
  wrap: { maxWidth: 620, width: '100%' },
  badge: {
    display: 'inline-block', fontFamily: "'DM Mono', monospace",
    fontSize: 11, letterSpacing: 2, color: '#00FF88',
    border: '1px solid rgba(0,255,136,0.3)', padding: '4px 12px',
    borderRadius: 100, marginBottom: 32,
  },
  introTitle: {
    fontFamily: "'Syne', sans-serif", fontSize: 'clamp(40px, 8vw, 70px)',
    fontWeight: 800, lineHeight: 1.05, letterSpacing: -2,
    margin: '0 0 24px', color: '#F0EDE8',
  },
  introDesc: { fontSize: 16, lineHeight: 1.75, color: 'rgba(240,237,232,0.58)', marginBottom: 36 },
  label: {
    fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: 2.5,
    color: 'rgba(255,255,255,0.38)', textTransform: 'uppercase',
    marginBottom: 8, display: 'block',
  },
  input: {
    width: '100%', background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8,
    padding: '14px 16px', color: '#F0EDE8', fontSize: 16,
    fontFamily: "'DM Sans', sans-serif", outline: 'none', boxSizing: 'border-box',
  },
  textarea: {
    width: '100%', background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8,
    padding: '14px 16px', color: '#F0EDE8', fontSize: 15,
    fontFamily: "'DM Sans', sans-serif", outline: 'none',
    resize: 'vertical', boxSizing: 'border-box', lineHeight: 1.6, minHeight: 110,
  },
  partTag: {
    fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: 3,
    color: 'rgba(255,255,255,0.28)', marginBottom: 20, textTransform: 'uppercase',
  },
  accentLabel: {
    fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 11,
    letterSpacing: 4, textTransform: 'uppercase', display: 'block', marginBottom: 4,
  },
  sectionTitle: {
    fontFamily: "'Syne', sans-serif", fontWeight: 700,
    fontSize: 'clamp(26px, 5vw, 40px)', letterSpacing: -1,
    color: '#F0EDE8', margin: 0, lineHeight: 1.1,
  },
  desc: { fontSize: 14, lineHeight: 1.7, color: 'rgba(240,237,232,0.48)', margin: '14px 0 28px', fontStyle: 'italic' },
  fields: { display: 'flex', flexDirection: 'column', gap: 20 },
  fieldGroup: { display: 'flex', flexDirection: 'column', gap: 8 },
  fieldLabel: { fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: 2.5, fontWeight: 500, textTransform: 'uppercase' },
  dica: {
    marginTop: 36, display: 'flex', gap: 14, padding: '18px 22px',
    border: '1px solid rgba(255,215,0,0.15)', borderRadius: 10,
    background: 'rgba(255,215,0,0.04)',
  },
  dicaText: { fontSize: 13, lineHeight: 1.7, color: 'rgba(240,237,232,0.5)', margin: 0, fontStyle: 'italic' },
}
