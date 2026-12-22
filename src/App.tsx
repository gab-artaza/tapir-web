import { useRef, useState, type FormEvent, type ReactNode } from 'react'

const icons = {
  arrow: 'M4 12h15m-6-6 6 6-6 6', diagonal: 'M6 18 18 6M8 6h10v10',
  sheets: 'M9 3h8l4 4v14H9zM17 3v5h4M13 12h4m-4 4h4M5 6H3v13h2',
  clock: 'M12 7v5l3 2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
  signal: 'M3 3v18h18M7 15l4-4 4 2 5-6m-4 0h4v4', code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18',
  flow: 'M3 3h6v6H3zM15 15h6v6h-6zM9 6h5a4 4 0 0 1 4 4v5m-3-3 3 3 3-3',
  shield: 'M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10Zm-3-10 2 2 4-4',
  pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z',
  menu: 'M4 7h16M4 12h16M4 17h16', close: 'm6 6 12 12M18 6 6 18', copy: 'M8 8h13v13H8zM16 4H4v12',
} as const
function Icon({ name, size = 20 }: { name: keyof typeof icons; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]} /></svg>
}
function Brand() {
  return <a href="#inicio" aria-label="Tapir Tecnologías, inicio" className="inline-flex min-h-11 items-center gap-2.5">
    <span className="grid size-11 place-items-center rounded-[10px] bg-pine text-lime">
      <svg aria-hidden="true" viewBox="0 0 56 43" className="h-8 w-10" fill="currentColor">
        <path d="M7 17 13 8 23 4l14 2-2 9h-9l-9 10H8l3 5v9h7l-4-6 7-10h12l-7 10 4 6h-7l-5-7 2-3h5l-5 7 2 3H8v-9l-3-5 2-3h7l9-9h11l1-2H22l-8 8H7Zm31-11 5 1 1-4c3 0 4 2 5 5l3 3 3 7v8l-4-1c-1-4-4-5-8-5l-3-3 1 7-6 13 2 2h-6l5-24 2-9Zm9 8 3 2-1-3-2 1Z"/><path d="M2 19h10v2H2zm0 6h8v2H2z"/><circle cx="2" cy="20" r="1.8"/><circle cx="2" cy="26" r="1.8"/>
      </svg>
    </span>
    <span className="flex flex-col leading-none"><strong className="text-[23px] font-extrabold tracking-[-.055em]">TAPIR</strong><span className="mt-1 font-mono text-xs font-medium tracking-[.12em]">TECNOLOGÍAS</span></span>
  </a>
}
function Blueprint() {
  return <div className="relative isolate overflow-hidden rounded-[22px] border border-[#29473e] bg-pine text-[#d4e4d9]">
    <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-2 px-4 pt-5 font-mono text-xs tracking-[.08em] sm:px-6 sm:pt-6">
      <span>FIG 01 / TAPIR</span><span className="flex items-center gap-2 rounded-full border border-[#547462] bg-[#19372b] px-2.5 py-1.5 text-[#e1fabe]"><i className="size-1.5 rounded-full bg-lime" /> SISTEMA ACTIVO</span>
    </div>
    <svg aria-hidden="true" viewBox="0 0 590 480" className="block h-auto min-h-[300px] w-full" fill="none">
      <defs>
        <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0v24" stroke="#8eb79d" strokeOpacity=".15"/></pattern>
        <pattern id="lines" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(36)"><path d="M0 0v5" stroke="#adbd99" strokeOpacity=".3" strokeWidth="2"/></pattern>
        <linearGradient id="body" x1="117" y1="132" x2="390" y2="391" gradientUnits="userSpaceOnUse"><stop stopColor="#b8d5a4"/><stop offset="1" stopColor="#3d6c53"/></linearGradient>
        <linearGradient id="head" x1="401" y1="133" x2="515" y2="295" gradientUnits="userSpaceOnUse"><stop stopColor="#d6f5a5"/><stop offset="1" stopColor="#76a87a"/></linearGradient>
        <radialGradient id="halo"><stop stopColor="#395c46"/><stop offset="1" stopColor="#142d25"/></radialGradient>
      </defs>
      <path fill="url(#halo)" d="M0 0h590v480H0z"/><path fill="url(#grid)" d="M0 0h590v480H0z"/>
      <g stroke="#8cb99e" strokeOpacity=".36">
        <circle cx="302" cy="240" r="171" strokeDasharray="3 6"/><circle cx="302" cy="240" r="145"/><circle cx="302" cy="240" r="119"/>
        <path d="M29 90h99l32 32m397-31h-90l-39 40M30 394h73l44-44m410 50h-92l-33-33M35 240h522M302 67v352M69 104v273m454-273v273" strokeDasharray="5 6"/>
        <path d="M29 110V90h20m488 1h20v20M30 374v20h20m487 6h20v-20M63 240h12m-6-6v12m448 0h12m-6-6v12M296 93h12m-6-6v12m-6 294h12m-6-6v12"/>
      </g>
      <g transform="translate(4 8)" strokeLinejoin="round">
        <path d="m190 155 64-31 92 17-13 62-38 28-34 2-68 105v34h-42l-1-57 15-31-15-25-25 20 13-42 22-47Z" fill="url(#body)" stroke="#c1dfa7" strokeWidth="1.7"/>
        <path d="m190 155 64-31 92 17-38 33-55-12-85 29 26-36Z" fill="#c5dfa3" fillOpacity=".57"/>
        <path d="m125 279 13-42 22-47 93-28 55 12-17 18-46-1-49 47-33 1-13 20Z" fill="url(#lines)"/>
        <path d="m263 237 57-6-17 54-64 5-9 21 25 61h-41l-23-47Z" fill="#294e3c" stroke="#aace98" strokeWidth="1.4"/>
        <path d="m411 255 13 48 31 64h-43l-30-47Z" fill="#456f53" stroke="#aace98" strokeWidth="1.5"/>
        <path d="m351 143 25 4 13 28-1-25-3-23c15-2 23 6 29 19 26 9 42 22 57 42 24 26 37 52 37 82l-22-4c-8-22-20-30-43-30-20 1-31-8-44-25l7 47-42 82 15 26h-40l-15-72Z" fill="url(#head)" stroke="#d7f1b6" strokeWidth="1.8"/>
        <path d="m416 142 9-16c7 3 11 11 11 25Z" fill="#7ea97a" stroke="#bddb9e" strokeWidth="1.4"/>
        <path d="m350 149 8 110-25 104-9-69Z" fill="#719b75" stroke="#d5efb2" strokeWidth="1.4"/>
        <path d="m359 260 26-69 13 20 8 47-42 82 15 26h-40Z" fill="#395e48" fillOpacity=".73"/>
        <path d="m413 147 22 19 10 27 26-5m-26 5 17 34 33 8m-131 105 20-72 22-10m-162 30 28-30 39-6m-145 63 29-21 35-28" stroke="#e3f8c4" strokeOpacity=".45"/>
        <path d="m433 193 15 2 6 10-13-1Z" fill="#162e24" stroke="#e4f8bb" strokeWidth="1.4"/>
        <path d="M104 211h84l33-31h66m-158 60h63l42-39h75m-221 68h98l56-49h70" stroke="#173629" strokeWidth="8"/>
        <path d="M104 211h84l33-31h66m-158 60h63l42-39h75m-221 68h98l56-49h70" stroke="#d7f99f" strokeWidth="2"/>
        {[[104,211],[129,240],[88,269],[287,180],[309,201],[312,220]].map(([cx, cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4.5" fill="#173629" stroke="#d7f99f" strokeWidth="2"/>)}
      </g>
      <g stroke="#d7f99f" strokeOpacity=".7"><path d="M83 139h40l24 24m322 163 24 24h32"/><circle cx="82" cy="139" r="3"/><circle cx="526" cy="350" r="3"/></g>
    </svg>
    <div className="absolute inset-x-4 bottom-4 flex justify-between gap-2 border-t border-[#547462] pt-3 font-mono text-xs tracking-wide sm:inset-x-6 sm:bottom-5"><span>INGENIERÍA DE SOFTWARE</span><span className="text-right">24°47′ S / 65°25′ O</span></div>
  </div>
}

const nav = [['Soluciones', '#soluciones'], ['Caso de éxito', '#caso-camara-tabaco'], ['Metodología', '#metodologia']]
const pains = [
  { icon: 'sheets', title: 'Procesos manuales y planillas dispersas', text: 'Tareas repetitivas o carga manual de datos que consumen horas del equipo y generan errores costosos.' },
  { icon: 'clock', title: 'Sistemas lentos o desactualizados', text: 'Herramientas viejas o webs difíciles de mantener que limitan la operación diaria o la atención al cliente.' },
  { icon: 'signal', title: 'Falta de visibilidad en tiempo real', text: 'Información crítica fragmentada que obliga a pedir reportes por separado para tomar decisiones.' },
] as const
const solutions = [
  { icon: 'code', title: 'Desarrollo de sistemas web a medida', text: 'Aplicaciones web, plataformas de gestión y portales adaptados a tus reglas de negocio.' },
  { icon: 'flow', title: 'Automatización de procesos y flujos', text: 'Integraciones y scripts a medida para publicar, sincronizar o procesar información clave de forma automática.' },
  { icon: 'shield', title: 'Soporte, evolución y continuidad', text: 'Mantenimiento técnico, seguridad, backups y mejoras continuas para que tu plataforma siga funcionando sin sorpresas.' },
] as const
const steps = [
  { title: 'Relevamiento y análisis funcional', text: 'Entendemos el proceso y definimos el alcance antes de programar para evitar desvíos.' },
  { title: 'Prototipado y validación', text: 'Diseñamos vistas y flujos en Figma para validar cómo se verá y usará la solución.' },
  { title: 'Desarrollo, seguimiento y entrega', text: 'Construimos con estándares sólidos (PHP, Laravel, MySQL/PostgreSQL, control de versiones) y gestionamos el avance en Jira y Confluence.' },
]
function Label({ children }: { children: ReactNode }) {
  return <p className="flex items-center gap-2.5 font-mono text-sm font-medium tracking-[.075em] uppercase"><span className="size-2 shrink-0 bg-current" aria-hidden="true" />{children}</p>
}
function CardGrid({ items, dark = false }: { items: readonly { icon: keyof typeof icons; title: string; text: string }[]; dark?: boolean }) {
  return <div className="mt-8 grid gap-4 md:grid-cols-3">{items.map(({ icon, title, text }, i) => <article key={title} className={`rounded-xl border p-6 ${dark ? 'border-[#486658] bg-[#203b30]' : 'border-line bg-[#fcfcf6]'}`}>
    <div className="mb-6 flex items-center justify-between"><span className={`grid size-11 place-items-center rounded-lg ${dark ? 'bg-lime text-pine' : 'bg-[#e7eee0] text-moss'}`}><Icon name={icon} size={22} /></span>{!dark && <span className="font-mono text-sm text-moss">0{i + 1}</span>}</div>
    <h3 className="card-title">{title}</h3><p className={`mt-2.5 leading-relaxed ${dark ? 'text-[#d5e4d8]' : 'text-ink-soft'}`}>{text}</p>
  </article>)}</div>
}
function CaseDiagram() {
  return <div className="case-board flex min-h-80 items-center justify-center rounded-2xl border border-[#c6d3c5] px-5 py-12 sm:px-9">
    <div className="w-full max-w-[370px] overflow-hidden rounded-xl border border-[#a7baab] bg-[#f8faf3] shadow-[8px_9px_0_#ccdcca]">
      <div className="flex items-center justify-between gap-3 border-b border-[#c6d3c5] px-4 py-3 font-mono text-sm uppercase"><span>Flujo de publicación</span><Icon name="flow" size={17} /></div>
      <ol className="space-y-2 p-4 sm:p-5">{['Datos de acopio diario', 'Procesamiento automático', 'Publicación en el sitio'].map((item, i) => <li key={item} className={`flex items-center gap-3 rounded-md border px-3 py-3 text-sm font-bold ${i === 2 ? 'border-[#96b678] bg-lime' : 'border-[#c6d3c5] bg-white'}`}><span className="font-mono text-xs">0{i + 1}</span>{item}</li>)}</ol>
    </div>
  </div>
}
function ContactForm() {
  const [feedback, setFeedback] = useState('')
  const [sending, setSending] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const requiredFields = [
      ['nombre', 'Ingresá tu nombre.'],
      ['empresa', 'Ingresá tu empresa.'],
      ['correo', 'Ingresá tu correo electrónico.'],
      ['telefono', 'Ingresá tu teléfono.'],
      ['consulta', 'Contanos qué necesitás resolver.'],
    ] as const
    const nextErrors: Record<string, string> = {}

    for (const [name, message] of requiredFields) {
      if (!String(formData.get(name) ?? '').trim()) nextErrors[name] = message
    }

    const email = String(formData.get('correo') ?? '').trim()
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.correo = 'Ingresá un correo electrónico válido.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      setFeedback('Revisá los campos marcados antes de enviar.')
      return
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim()
    if (!accessKey) {
      setFeedback('El formulario no está configurado. Falta la clave de Web3Forms.')
      return
    }
    setSending(true)
    setFeedback('')
    formData.set('access_key', accessKey)
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const result = await response.json()
      if (response.ok && result.success) {
        form.reset()
        setFeedback('Consulta enviada correctamente.')
      } else {
        setFeedback(result.message || 'No se pudo enviar la consulta.')
      }
    } catch {
      setFeedback('No se pudo conectar. Intentá nuevamente.')
    } finally {
      setSending(false)
    }
  }
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() || ''
  return <form noValidate onSubmit={submit} onInput={event => {
    const target = event.target
    if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
      if (target.name && errors[target.name]) {
        setErrors(current => {
          const next = { ...current }
          delete next[target.name]
          return next
        })
      }
    }
    if (feedback) setFeedback('')
  }} className="rounded-2xl border border-[#486658] bg-[#203b30] p-5 sm:p-7">
    <input type="hidden" name="access_key" value={accessKey} />
    <input type="hidden" name="subject" value="Nueva consulta desde la web Tapir" />
    <input type="hidden" name="from_name" value="Web Tapir" />
    <div className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className="field">Nombre<input name="nombre" autoComplete="name" placeholder="Tu nombre" required maxLength={120} aria-invalid={Boolean(errors.nombre)} aria-describedby={errors.nombre ? 'nombre-error' : undefined} /></label>
        {errors.nombre && <p id="nombre-error" className="mt-2 text-sm text-[#ffc2ba]">{errors.nombre}</p>}
      </div>
      <div>
        <label className="field">Empresa<input name="empresa" autoComplete="organization" placeholder="Tu empresa" required maxLength={160} aria-invalid={Boolean(errors.empresa)} aria-describedby={errors.empresa ? 'empresa-error' : undefined} /></label>
        {errors.empresa && <p id="empresa-error" className="mt-2 text-sm text-[#ffc2ba]">{errors.empresa}</p>}
      </div>
      <div>
        <label className="field">Correo electrónico<input type="email" name="correo" autoComplete="email" inputMode="email" placeholder="tu@correo.com" required maxLength={254} aria-invalid={Boolean(errors.correo)} aria-describedby={errors.correo ? 'correo-error' : undefined} /></label>
        {errors.correo && <p id="correo-error" className="mt-2 text-sm text-[#ffc2ba]">{errors.correo}</p>}
      </div>
      <div>
        <label className="field">Teléfono<input type="tel" name="telefono" autoComplete="tel" inputMode="tel" placeholder="Tu teléfono" required maxLength={50} aria-invalid={Boolean(errors.telefono)} aria-describedby={errors.telefono ? 'telefono-error' : undefined} /></label>
        {errors.telefono && <p id="telefono-error" className="mt-2 text-sm text-[#ffc2ba]">{errors.telefono}</p>}
      </div>
    </div>
    <label className="field mt-4">¿Qué necesitás resolver?<textarea name="consulta" placeholder="Contanos brevemente sobre tu proceso o sistema…" required rows={4} maxLength={3000} aria-invalid={Boolean(errors.consulta)} aria-describedby={errors.consulta ? 'consulta-error' : undefined} /></label>
    {errors.consulta && <p id="consulta-error" className="mt-2 text-sm text-[#ffc2ba]">{errors.consulta}</p>}
    <button type="submit" disabled={sending} className="button mt-5 bg-lime text-pine hover:bg-[#e1ffb8] disabled:cursor-not-allowed disabled:opacity-60">{sending ? 'Enviando…' : 'Enviar consulta'} <Icon name="arrow" /></button>
    <p className="mt-3 text-sm text-[#d5e4d8]">Tus datos se enviarán a Web3Forms para gestionar la consulta.</p>
    <p role="status" className="text-sm text-[#e1fabe] not-empty:mt-3">{feedback}</p>
  </form>
}

export default function App() {
  const [menu, setMenu] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  return <div id="inicio">
    <a href="#contenido" className="skip-link">Saltar al contenido</a>
    <header className="border-b border-line bg-paper" onKeyDown={event => { if (event.key === 'Escape' && menu) { setMenu(false); menuButton.current?.focus() } }}>
      <div className="wrap flex min-h-20 items-center justify-between gap-5">
        <Brand />
        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">{nav.map(([name, href]) => <a key={href} className="nav-link" href={href}>{name}</a>)}</nav>
        <a href="#contacto" className="button hidden border border-pine text-pine hover:bg-lime sm:inline-flex">Hablemos <Icon name="diagonal" size={17} /></a>
        <button type="button" ref={menuButton} className="button border border-line lg:hidden" aria-label={menu ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menu} aria-controls="menu-movil" onClick={() => setMenu(!menu)}><Icon name={menu ? 'close' : 'menu'} /></button>
      </div>
      <nav id="menu-movil" aria-label="Menú móvil" hidden={!menu} className="wrap border-t border-line py-3 lg:hidden">{[...nav, ['Hablemos', '#contacto']].map(([name, href]) => <a key={href} className="nav-link" href={href} onClick={() => setMenu(false)}>{name}</a>)}</nav>
    </header>
    <main id="contenido" tabIndex={-1}>
      <section className="wrap grid items-center gap-9 pt-11 pb-10 lg:grid-cols-[1.045fr_1fr] lg:gap-10 lg:pt-[62px] lg:pb-[55px]" aria-labelledby="hero-title">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#bdccb9] bg-[#eaf0e3] px-3 py-1.5 font-mono text-xs font-medium tracking-[.09em] text-moss"><span className="size-1.5 shrink-0 rounded-full bg-moss" /> SALTA, ARGENTINA · ESTUDIO DE SOFTWARE</p>
          <h1 id="hero-title" className="hero-title font-extrabold">Sistemas a medida y automatización web para empresas e instituciones <span className="text-moss">que no pueden frenar.</span></h1>
          <p className="mt-5 max-w-[510px] text-[17px] leading-[1.65] text-ink-soft">En Tapir Tecnologías combinamos análisis funcional e ingeniería de software para eliminar procesos manuales, ordenar la información y dar continuidad operativa real.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#contacto" className="button bg-pine text-white hover:bg-[#2b503e]">Agendar un diagnóstico <Icon name="diagonal" size={18} /></a>
            <a href="#caso-camara-tabaco" className="button border border-[#aabdaf] text-pine hover:bg-[#e9f0e4]">Ver caso de éxito <Icon name="arrow" size={18} /></a>
          </div>
        </div>
        <Blueprint />
      </section>
      <div className="border-y border-line bg-[#e9eee3]"><div className="wrap flex flex-wrap items-center justify-between gap-x-7 gap-y-2 py-4 font-mono text-sm font-medium text-moss"><span className="inline-flex items-center gap-2.5"><span className="size-2 shrink-0 rounded-full bg-moss" /> SOCIO TECNOLÓGICO A LARGO PLAZO</span><span className="hidden sm:inline">DESARROLLO / AUTOMATIZACIÓN / SOPORTE</span></div></div>
      <section className="wrap section-pad" aria-labelledby="dolores-title">
        <div className="text-moss"><Label>01 / Por qué nos buscan</Label></div>
        <h2 id="dolores-title" className="section-title mt-4">Lo que frena tu operación.</h2>
        <CardGrid items={pains} />
      </section>
      <section id="soluciones" className="bg-pine text-[#f6f8ef]" aria-labelledby="soluciones-title">
        <div className="wrap section-pad">
          <div className="text-lime"><Label>02 / Qué resolvemos</Label></div>
          <h2 id="soluciones-title" className="section-title mt-4">Tecnología al servicio<br className="hidden sm:block" /> de tu operación.</h2>
          <CardGrid items={solutions} dark />
        </div>
      </section>
      <section id="caso-camara-tabaco" className="wrap section-pad grid items-center gap-8 lg:grid-cols-[1.08fr_1fr] lg:gap-14" aria-labelledby="caso-title">
        <div>
          <div className="text-moss"><Label>03 / Caso destacado</Label></div>
          <h2 id="caso-title" className="section-title mt-4">Cámara del Tabaco de Salta</h2>
          <p className="mt-3 text-xl font-bold text-moss">Rediseño institucional y automatización del acopio diario</p>
          <p className="mt-4 leading-relaxed text-ink-soft">Relevamiento funcional junto a la institución, rediseño del sitio web en WordPress y desarrollo de scripts PHP personalizados para la publicación automática del acopio diario. Así los productores y actores del sector pueden acceder con agilidad a información clave. Brindamos soporte técnico continuo desde 2023.</p>
          <p className="mt-5 border-l-2 border-moss pl-4 leading-relaxed text-ink-soft"><strong className="text-pine">Enfoque:</strong> análisis funcional + experiencia de usuario + automatización enfocada en la disponibilidad de información.</p>
        </div>
        <CaseDiagram />
      </section>
      <section id="metodologia" className="border-y border-line bg-[#edf0e7]" aria-labelledby="metodo-title">
        <div className="wrap section-pad">
          <div className="text-moss"><Label>04 / Metodología</Label></div>
          <h2 id="metodo-title" className="section-title mt-4">Cómo trabajamos.</h2>
          <ol className="mt-9 grid gap-6 md:grid-cols-3">{steps.map(({ title, text }, i) => <li key={title} className="border-t border-[#9db19f] pt-5"><span className="font-mono text-sm font-medium text-moss">PASO 0{i + 1}</span><h3 className="card-title mt-3">{title}</h3><p className="mt-2.5 leading-relaxed text-ink-soft">{text}</p></li>)}</ol>
          <aside className="mt-8 flex items-start gap-3 rounded-xl border border-line bg-paper p-5"><span className="mt-0.5 shrink-0 text-moss"><Icon name="pin" /></span><p className="leading-relaxed text-ink-soft"><strong className="text-pine">Respaldo profesional.</strong> Somos un equipo de Licenciados en Análisis de Sistemas con base en Salta, Argentina. Diseñamos soluciones robustas, escalables y orientadas a resultados de negocio.</p></aside>
        </div>
      </section>
      <section id="contacto" className="bg-pine text-[#f6f8ef]" aria-labelledby="contacto-title">
        <div className="wrap section-pad grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <div className="text-lime"><Label>05 / Contacto</Label></div>
            <h2 id="contacto-title" className="section-title mt-4">¿Tienes un proceso manual, un sistema que quedó chico o una plataforma que necesita respaldo serio?</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-[#d5e4d8]">Conversemos sobre tu operación actual y evaluemos una solución concreta, con alcance claro y prioridades definidas.</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
    <footer className="wrap flex flex-wrap items-center justify-between gap-4 py-6">
      <Brand /><p className="flex items-center gap-2 text-sm text-ink-soft"><Icon name="pin" size={16} /> Salta, Argentina</p>
      <a href="#inicio" className="nav-link">Volver al inicio <Icon name="diagonal" size={16} /></a>
    </footer>
  </div>
}
