'use client'
import { useState } from 'react'

const SECTIONS = [
  {
    id: 'meta',
    part: null,
    title: null,
    isIntro: true,
  },
  {
    id: 'gameplay',
    part: 'PARTE 1 — CONCEITO BASE',
    partNum: 1,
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
    partNum: 2,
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
    part: null,
    partNum: null,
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
    partNum: 3,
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
    part: null,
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
    partNum: 4,
    title: 'NARRATIVA',
    subtitle: 'Qual é a história do seu jogo?',
    description: 'Defina o tema e como a narrativa vai acontecer dentro do jogo.',
    color: '#38BDF8',
    fields: [
      { key: 'tema', label: 'TEMA', hint: 'O que o jogo quer comunicar? Com o que ele está preocupado?' },
      { key: 'contexto', label: 'CONTEXTO / HISTÓRIA EM UMA FRASE', hint: 'O pitch narrativo do jogo' },
      { key: 'ferramentas', label: 'FERRAMENTAS NARRATIVAS QUE USARIA', hint: 'Diálogo, narrador, cutscene, audio log, construção de mundo...' },
      { key: 'como_descobre', label: 'COMO O JOGADOR DESCOBRE A HISTÓRIA?', hint: 'De forma ativa, passiva, explorando o mundo...' },
    ]
  },
  {
    id: 'ui',
    part: null,
    title: 'UI & CONTROLE',
    subtitle: 'Como o jogador interage?',
    description: 'Pense na interface que aparece na tela e em como o jogador vai controlar o jogo.',
    color: '#38BDF8',
    fields: [
      { key: 'plataforma', label: 'PLATAFORMA ALVO', hint: 'Mobile, PC, console, cross-platform...' },
      { key: 'controle', label: 'TIPO DE CONTROLE', hint: 'Toque, teclado, analógico, giroscópio...' },
      { key: 'hud', label: 'O QUE VAI APARECER NA HUD/INTERFACE?', hint: 'Barra de vida, mapa, inventário, pontuação...', tall: true },
      { key: 'principio_ui', label: 'UM PRINCÍPIO DE UI QUE VOCÊ VAI SEGUIR', hint: 'Ex: "menos é mais", "tudo visível na tela", "diegético sempre"' },
    ]
  },
  {
    id: 'reflexao',
    part: 'REFLEXÃO FINAL',
    title: null,
    isReflexao: true,
    color: '#FFD700',
    fields: [
      { key: 'diferencial', label: 'QUAL É O DIFERENCIAL DO SEU JOGO?', hint: 'Em uma frase: o que o distingue de jogos do mesmo gênero?', tall: true },
      { key: 'dificil', label: 'QUAL FOI O ELEMENTO MAIS DIFÍCIL DE DEFINIR?', hint: 'E por que foi difícil?', tall: true },
    ]
  }
]

const TOTAL_STEPS = SECTIONS.length

export default function Page() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('')

  const section = SECTIONS[step]
  const progress = step / (TOTAL_STEPS - 1)

  function updateField(key, val) {
    setAnswers(prev => ({ ...prev, [key]: val }))
  }

  async function handleSubmit() {
    setStatus('loading')
    setErrorMsg('')
    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, answers })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Erro ao enviar')
      setStatus('success')
    } catch (e) {
      setStatus('error')
      setErrorMsg(e.message)
    }
  }

  function canAdvance() {
    if (section.isIntro) return name.trim().length > 1 && email.includes('@')
    return true
  }

  if (status === 'success') {
    return <SuccessScreen name={name} email={email} />
  }

  return (
    <div style={styles.root}>
      <div style={styles.noise} />

      {/* Progress bar */}
      <div style={styles.progressBar}>
        <div style={{ ...styles.progressFill, width: `${progress * 100}%` }} />
      </div>

      {/* Step counter */}
      <div style={styles.stepCounter}>
        <span style={styles.stepMono}>{String(step + 1).padStart(2, '0')}</span>
        <span style={styles.stepSep}>/</span>
        <span style={styles.stepMono}>{String(TOTAL_STEPS).padStart(2, '0')}</span>
      </div>

      <main style={styles.main}>
        {section.isIntro ? (
          <IntroSection name={name} setName={setName} email={email} setEmail={setEmail} />
        ) : section.isReflexao ? (
          <ReflexaoSection section={section} answers={answers} updateField={updateField} />
        ) : (
          <FormSection section={section} answers={answers} updateField={updateField} />
        )}
      </main>

      {/* Navigation */}
      <nav style={styles.nav}>
        {step > 0 && (
          <button style={styles.btnBack} onClick={() => setStep(s => s - 1)}>
            ← voltar
          </button>
        )}
        <div style={{ flex: 1 }} />
        {step < TOTAL_STEPS - 1 ? (
          <button
            style={{ ...styles.btnNext, opacity: canAdvance() ? 1 : 0.35 }}
            disabled={!canAdvance()}
            onClick={() => setStep(s => s + 1)}
          >
            {step === 0 ? 'começar →' : 'próximo →'}
          </button>
        ) : (
          <button
            style={{ ...styles.btnSubmit, opacity: status === 'loading' ? 0.6 : 1 }}
            disabled={status === 'loading'}
            onClick={handleSubmit}
          >
            {status === 'loading' ? 'enviando...' : 'enviar exercício ✦'}
          </button>
        )}
      </nav>
      {status === 'error' && (
        <p style={styles.errorMsg}>⚠ {errorMsg}</p>
      )}
    </div>
  )
}

function IntroSection({ name, setName, email, setEmail }) {
  return (
    <div style={styles.introWrap}>
      <div style={styles.badge}>⏱ 25 minutos</div>
      <h1 style={styles.introTitle}>
        Exercício de<br />
        <em style={styles.introEmphasis}>Game Design</em>
      </h1>
      <p style={styles.introDesc}>
        Você vai criar o esboço de um jogo original aplicando os conceitos estudados.
        Responda cada seção com base na sua ideia — não existe resposta certa ou errada,
        o objetivo é <strong>pensar como um game designer</strong>.
      </p>
      <div style={styles.introFields}>
        <label style={styles.label}>SEU NOME</label>
        <input
          style={styles.input}
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Como você se chama?"
          autoFocus
        />
        <label style={{ ...styles.label, marginTop: 24 }}>SEU E-MAIL</label>
        <input
          style={styles.input}
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="para onde enviamos suas respostas"
          type="email"
        />
        <p style={styles.emailNote}>Você receberá uma cópia das suas respostas por e-mail ao final.</p>
      </div>
    </div>
  )
}

function FormSection({ section, answers, updateField }) {
  return (
    <div style={styles.sectionWrap}>
      {section.part && (
        <div style={styles.partTag}>{section.part}</div>
      )}
      <div style={styles.sectionHeader}>
        <span style={{ ...styles.sectionAccent, color: section.color }}>{section.title}</span>
        <h2 style={styles.sectionTitle}>{section.subtitle}</h2>
      </div>
      <p style={styles.sectionDesc}>{section.description}</p>
      <div style={styles.fields}>
        {section.fields.map(field => (
          <div key={field.key} style={styles.fieldGroup}>
            <label style={{ ...styles.fieldLabel, color: section.color }}>{field.label}</label>
            {field.tall ? (
              <textarea
                style={styles.textarea}
                value={answers[field.key] || ''}
                onChange={e => updateField(field.key, e.target.value)}
                placeholder={field.hint}
                rows={4}
              />
            ) : (
              <input
                style={styles.input}
                value={answers[field.key] || ''}
                onChange={e => updateField(field.key, e.target.value)}
                placeholder={field.hint}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function ReflexaoSection({ section, answers, updateField }) {
  return (
    <div style={styles.sectionWrap}>
      <div style={styles.partTag}>{section.part}</div>
      <p style={styles.sectionDesc}>
        Você chegou até aqui — agora olhe para tudo que criou e reflita.
      </p>
      <div style={styles.fields}>
        {section.fields.map(field => (
          <div key={field.key} style={styles.fieldGroup}>
            <label style={{ ...styles.fieldLabel, color: '#FFD700' }}>{field.label}</label>
            <textarea
              style={styles.textarea}
              value={answers[field.key] || ''}
              onChange={e => updateField(field.key, e.target.value)}
              placeholder={field.hint}
              rows={5}
            />
          </div>
        ))}
      </div>
      <div style={styles.dica}>
        <span style={styles.dicaIcon}>✦</span>
        <p style={styles.dicaText}>
          Um bom jogo nasce de uma mecânica forte. Se você consegue imaginar 10 situações
          divertidas usando a sua mecânica principal, você está no caminho certo.
        </p>
      </div>
    </div>
  )
}

function SuccessScreen({ name, email }) {
  return (
    <div style={styles.successRoot}>
      <div style={styles.noise} />
      <div style={styles.successInner}>
        <div style={styles.successIcon}>✦</div>
        <h1 style={styles.successTitle}>Exercício enviado!</h1>
        <p style={styles.successText}>
          Parabéns, <strong>{name}</strong>. Suas respostas foram salvas e enviadas para{' '}
          <strong>{email}</strong>.
        </p>
        <p style={styles.successSub}>
          Verifique sua caixa de entrada — pode cair no spam às vezes.
        </p>
      </div>
    </div>
  )
}

// ── Styles ──────────────────────────────────────────────

const styles = {
  root: {
    minHeight: '100vh',
    background: '#0A0A0F',
    color: '#F0EDE8',
    fontFamily: "'DM Sans', sans-serif",
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    overflowX: 'hidden',
  },
  noise: {
    position: 'fixed',
    inset: 0,
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
    opacity: 0.6,
    pointerEvents: 'none',
    zIndex: 0,
  },
  progressBar: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    background: 'rgba(255,255,255,0.08)',
    zIndex: 100,
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #00FF88, #38BDF8)',
    transition: 'width 0.5s cubic-bezier(0.4,0,0.2,1)',
  },
  stepCounter: {
    position: 'fixed',
    top: 20,
    right: 24,
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    zIndex: 100,
  },
  stepMono: {
    fontFamily: "'DM Mono', monospace",
    fontSize: 12,
    color: 'rgba(255,255,255,0.4)',
    letterSpacing: 1,
  },
  stepSep: {
    color: 'rgba(255,255,255,0.2)',
    fontSize: 11,
  },
  main: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '80px 24px 120px',
    position: 'relative',
    zIndex: 1,
  },
  nav: {
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    display: 'flex',
    alignItems: 'center',
    padding: '16px 32px 24px',
    background: 'linear-gradient(to top, #0A0A0F 60%, transparent)',
    zIndex: 100,
    gap: 12,
  },
  btnBack: {
    background: 'transparent',
    border: '1px solid rgba(255,255,255,0.12)',
    color: 'rgba(255,255,255,0.5)',
    padding: '10px 20px',
    borderRadius: 8,
    cursor: 'pointer',
    fontFamily: "'DM Mono', monospace",
    fontSize: 13,
    letterSpacing: 0.5,
    transition: 'all 0.2s',
  },
  btnNext: {
    background: '#F0EDE8',
    border: 'none',
    color: '#0A0A0F',
    padding: '12px 28px',
    borderRadius: 8,
    cursor: 'pointer',
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: 15,
    letterSpacing: 0.3,
    transition: 'all 0.2s',
  },
  btnSubmit: {
    background: 'linear-gradient(135deg, #00FF88, #38BDF8)',
    border: 'none',
    color: '#0A0A0F',
    padding: '14px 32px',
    borderRadius: 8,
    cursor: 'pointer',
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: 15,
    letterSpacing: 0.5,
    transition: 'all 0.2s',
  },
  errorMsg: {
    position: 'fixed',
    bottom: 80,
    left: '50%',
    transform: 'translateX(-50%)',
    color: '#FF6B6B',
    fontFamily: "'DM Mono', monospace",
    fontSize: 13,
    zIndex: 200,
    background: 'rgba(10,10,15,0.9)',
    padding: '8px 16px',
    borderRadius: 6,
    border: '1px solid rgba(255,107,107,0.3)',
  },

  // Intro
  introWrap: {
    maxWidth: 560,
    width: '100%',
  },
  badge: {
    display: 'inline-block',
    fontFamily: "'DM Mono', monospace",
    fontSize: 11,
    letterSpacing: 2,
    color: '#00FF88',
    border: '1px solid rgba(0,255,136,0.3)',
    padding: '4px 12px',
    borderRadius: 100,
    marginBottom: 32,
  },
  introTitle: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 'clamp(40px, 8vw, 72px)',
    fontWeight: 800,
    lineHeight: 1.05,
    letterSpacing: -2,
    margin: '0 0 24px',
    color: '#F0EDE8',
  },
  introEmphasis: {
    fontStyle: 'italic',
    color: '#00FF88',
    fontWeight: 700,
  },
  introDesc: {
    fontSize: 16,
    lineHeight: 1.7,
    color: 'rgba(240,237,232,0.6)',
    marginBottom: 40,
  },
  introFields: {
    display: 'flex',
    flexDirection: 'column',
  },
  emailNote: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.3)',
    fontFamily: "'DM Mono', monospace",
    marginTop: 10,
    letterSpacing: 0.3,
  },

  // Section
  sectionWrap: {
    maxWidth: 620,
    width: '100%',
  },
  partTag: {
    fontFamily: "'DM Mono', monospace",
    fontSize: 10,
    letterSpacing: 3,
    color: 'rgba(255,255,255,0.3)',
    marginBottom: 20,
    textTransform: 'uppercase',
  },
  sectionHeader: {
    marginBottom: 8,
  },
  sectionAccent: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: 12,
    letterSpacing: 4,
    textTransform: 'uppercase',
    display: 'block',
    marginBottom: 4,
  },
  sectionTitle: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: 'clamp(26px, 5vw, 42px)',
    letterSpacing: -1,
    color: '#F0EDE8',
    margin: 0,
    lineHeight: 1.1,
  },
  sectionDesc: {
    fontSize: 14,
    lineHeight: 1.65,
    color: 'rgba(240,237,232,0.5)',
    margin: '16px 0 32px',
    fontStyle: 'italic',
  },
  fields: {
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
  },
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  fieldLabel: {
    fontFamily: "'DM Mono', monospace",
    fontSize: 10,
    letterSpacing: 2.5,
    fontWeight: 500,
    textTransform: 'uppercase',
  },

  // Inputs
  label: {
    fontFamily: "'DM Mono', monospace",
    fontSize: 10,
    letterSpacing: 2.5,
    color: 'rgba(255,255,255,0.4)',
    textTransform: 'uppercase',
    marginBottom: 8,
    display: 'block',
  },
  input: {
    width: '100%',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 8,
    padding: '14px 16px',
    color: '#F0EDE8',
    fontSize: 16,
    fontFamily: "'DM Sans', sans-serif",
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s',
  },
  textarea: {
    width: '100%',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 8,
    padding: '14px 16px',
    color: '#F0EDE8',
    fontSize: 15,
    fontFamily: "'DM Sans', sans-serif",
    outline: 'none',
    resize: 'vertical',
    boxSizing: 'border-box',
    lineHeight: 1.6,
    minHeight: 110,
  },

  // Dica
  dica: {
    marginTop: 40,
    display: 'flex',
    gap: 16,
    padding: '20px 24px',
    border: '1px solid rgba(255,215,0,0.15)',
    borderRadius: 12,
    background: 'rgba(255,215,0,0.04)',
  },
  dicaIcon: {
    color: '#FFD700',
    fontSize: 18,
    flexShrink: 0,
    marginTop: 2,
  },
  dicaText: {
    fontSize: 14,
    lineHeight: 1.7,
    color: 'rgba(240,237,232,0.55)',
    margin: 0,
    fontStyle: 'italic',
  },

  // Success
  successRoot: {
    minHeight: '100vh',
    background: '#0A0A0F',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  successInner: {
    textAlign: 'center',
    maxWidth: 480,
    padding: 32,
    position: 'relative',
    zIndex: 1,
  },
  successIcon: {
    fontSize: 48,
    color: '#00FF88',
    marginBottom: 24,
    display: 'block',
    fontFamily: "'Syne', sans-serif",
  },
  successTitle: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: 48,
    letterSpacing: -2,
    color: '#F0EDE8',
    margin: '0 0 16px',
  },
  successText: {
    fontSize: 17,
    lineHeight: 1.7,
    color: 'rgba(240,237,232,0.7)',
    margin: '0 0 12px',
  },
  successSub: {
    fontFamily: "'DM Mono', monospace",
    fontSize: 12,
    color: 'rgba(255,255,255,0.3)',
    letterSpacing: 0.3,
  },
}
