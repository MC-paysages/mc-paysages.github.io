import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, AtSign, Check, Loader2, Mail, MapPin, Phone, RotateCcw, Ruler, Send, User } from 'lucide-react'
import Icon from './Icon'
import { CONTACT, NEEDS, SURFACES, WEB3FORMS_KEY } from '../data/site'

const EASE = [0.22, 1, 0.36, 1]

function buildMailto(form) {
  const needs = NEEDS.filter((n) => form.needs.includes(n.id)).map((n) => n.label).join(', ') || 'Non précisé'
  const subject = `Demande de devis gratuit : ${needs} (${form.ville || 'ville non précisée'})`
  const body = [
    'Bonjour MC Paysages,',
    '',
    'Je souhaite recevoir un devis gratuit.',
    '',
    `Besoin : ${needs}`,
    `Surface estimée : ${form.surface || 'Non précisée'}`,
    `Ville : ${form.ville}`,
    `Nom : ${form.nom || 'Non précisé'}`,
    `Téléphone : ${form.tel}`,
    `Email : ${form.email || 'Non précisé'}`,
    '',
    form.message ? `Précisions : ${form.message}` : '',
    '',
    'Merci et à bientôt.',
  ].join('\n')
  return `${CONTACT.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

const EMPTY = { needs: [], surface: '', ville: '', nom: '', tel: '', email: '', message: '', botcheck: false }

const needLabels = (ids) => NEEDS.filter((n) => ids.includes(n.id)).map((n) => n.label).join(', ')

function Field({ icon: I, label, error, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold tracking-[0.14em] text-encre/60 uppercase">{label}</span>
      <span
        className={`flex items-center gap-3 rounded-2xl border bg-lin px-4 transition-all duration-300 focus-within:border-feuille focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(74,139,59,0.12)] ${
          error ? 'border-red-400' : 'border-trait'
        }`}
      >
        <I className="h-4 w-4 shrink-0 text-feuille" />
        {children}
      </span>
      <AnimatePresence>
        {error && (
          <motion.span initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 block text-xs font-medium text-red-600">
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  )
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [status, setStatus] = useState('idle') // idle | sending | ok | mail | error
  const [mailto, setMailto] = useState('')

  // Pré-sélection depuis les cartes "Savoir-faire"
  useEffect(() => {
    const onNeed = (e) => e.detail && setForm((f) => (f.needs.includes(e.detail) ? f : { ...f, needs: [...f.needs, e.detail] }))
    window.addEventListener('mc:need', onNeed)
    return () => window.removeEventListener('mc:need', onNeed)
  }, [])

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const toggleNeed = (id) =>
    setForm((f) => ({ ...f, needs: f.needs.includes(id) ? f.needs.filter((n) => n !== id) : [...f.needs, id] }))

  const submit = async (e) => {
    e.preventDefault()
    const err = {}
    if (!form.needs.length) err.needs = 'Choisissez au moins un besoin.'
    if (!form.ville.trim()) err.ville = 'Indiquez la ville du chantier.'
    if (!/^(?:\+33\s?|0)[1-9](?:[\s.-]?\d{2}){4}$/.test(form.tel.trim())) err.tel = 'Numéro de téléphone invalide (ex : 06 12 34 56 78).'
    setErrors(err)
    if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email.trim())) err.email = 'Adresse email invalide.'
    setErrors(err)
    if (Object.keys(err).length) return
    const link = buildMailto(form)
    setMailto(link)

    // Mode de secours sans clé : ouverture de la messagerie du visiteur
    if (!WEB3FORMS_KEY) {
      setStatus('mail')
      setSent(true)
      window.location.href = link
      return
    }

    // Envoi direct : la demande arrive dans la boîte MCPaysagepro@outlook.fr
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Nouvelle demande de devis : ${needLabels(form.needs)} (${form.ville})`,
          from_name: 'Site MC Paysages',
          ...(form.email.trim() ? { replyto: form.email.trim() } : {}),
          botcheck: form.botcheck,
          Besoin: needLabels(form.needs),
          'Surface estimée': form.surface || 'Non précisée',
          Ville: form.ville,
          Nom: form.nom || 'Non précisé',
          Téléphone: form.tel,
          Email: form.email || 'Non précisé',
          Précisions: form.message || 'Aucune',
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.success) throw new Error(data.message || 'Envoi impossible')
      setStatus('ok')
      setSent(true)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="grid overflow-hidden rounded-[2rem] border border-trait bg-white shadow-[0_50px_100px_-60px_rgba(22,33,27,0.45)] lg:grid-cols-12">
        {/* Colonne infos */}
        <div className="relative isolate overflow-hidden bg-foret p-8 text-lin sm:p-12 lg:col-span-5">
          <div className="grain pointer-events-none absolute inset-0 -z-10 opacity-[0.07] mix-blend-overlay" />
          <svg aria-hidden viewBox="0 0 200 200" className="absolute -bottom-20 -left-16 -z-10 h-80 w-80 text-feuille/25">
            <path fill="currentColor" d="M100 190C40 160 15 110 40 40c50 10 100 40 60 150Z" />
            <path fill="currentColor" opacity=".6" d="M100 190c20-70 50-120 85-150 12 60-15 120-85 150Z" />
          </svg>
          <p className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-feuille-300 uppercase">
            <span className="h-px w-8 bg-feuille-300" /> Devis express
          </p>
          <h2 className="mt-5 text-balance font-serif text-4xl leading-[1.05] font-light sm:text-5xl">
            Parlons de votre <em className="text-feuille-300">extérieur</em>.
          </h2>
          <p className="mt-6 max-w-sm leading-relaxed text-lin/70">
            Décrivez votre besoin en moins d’une minute. Le devis est gratuit et sans engagement, pour les
            particuliers comme pour les professionnels.
          </p>

          <div className="mt-10 space-y-3">
            <a href={CONTACT.phoneHref} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition-colors hover:bg-white/10">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-feuille text-white"><Phone className="h-5 w-5" /></span>
              <span>
                <span className="block text-xs text-lin/55">Appel direct</span>
                <span className="block font-serif text-2xl tracking-tight">{CONTACT.phoneDisplay}</span>
              </span>
              <ArrowRight className="ml-auto h-5 w-5 text-lin/40 transition-all group-hover:translate-x-1 group-hover:text-white" />
            </a>
            <a href={CONTACT.emailHref} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition-colors hover:bg-white/10">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-bois text-white"><Mail className="h-5 w-5" /></span>
              <span className="min-w-0">
                <span className="block text-xs text-lin/55">Par email</span>
                <span className="block truncate text-base font-semibold">{CONTACT.email}</span>
              </span>
              <ArrowRight className="ml-auto h-5 w-5 shrink-0 text-lin/40 transition-all group-hover:translate-x-1 group-hover:text-white" />
            </a>
          </div>

          <ul className="mt-10 space-y-3 text-sm text-lin/75">
            {['Devis gratuit et sans engagement', 'Intervention soignée, chantier laissé propre', 'Évacuation des déchets verts'].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <Check className="h-4 w-4 text-feuille-300" strokeWidth={3} /> {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Formulaire */}
        <div className="relative p-6 sm:p-12 lg:col-span-7">
          <AnimatePresence mode="wait">
            {!sent ? (
              <motion.form
                key="form"
                noValidate
                onSubmit={submit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -16, filter: 'blur(4px)' }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                <fieldset>
                  <legend className="mb-3 text-xs font-semibold tracking-[0.14em] text-encre/60 uppercase">
                    1. Votre besoin <span className="normal-case tracking-normal text-mousse">(plusieurs choix possibles)</span>
                  </legend>
                  <div className="grid grid-cols-2 gap-3">
                    {NEEDS.map((n) => {
                      const on = form.needs.includes(n.id)
                      return (
                        <motion.button
                          type="button"
                          key={n.id}
                          onClick={() => toggleNeed(n.id)}
                          aria-pressed={on}
                          whileTap={{ scale: 0.97 }}
                          className={`relative flex flex-col items-start gap-3 rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5 ${
                            on
                              ? 'border-feuille bg-feuille/[0.07] shadow-[0_0_0_4px_rgba(74,139,59,0.12)]'
                              : 'border-trait bg-lin hover:border-feuille/40 hover:bg-white'
                          }`}
                        >
                          <span className={`grid h-10 w-10 place-items-center rounded-xl transition-colors ${on ? 'bg-feuille text-white' : 'bg-white text-foret'}`}>
                            <Icon name={n.icon} className="h-5 w-5" strokeWidth={1.75} />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-encre">{n.label}</span>
                            <span className="mt-0.5 hidden text-xs text-mousse sm:block">{n.hint}</span>
                          </span>
                          <span
                            className={`absolute top-3 right-3 grid h-5 w-5 place-items-center rounded-full border transition-all ${
                              on ? 'border-feuille bg-feuille' : 'border-trait bg-white'
                            }`}
                          >
                            <AnimatePresence>
                              {on && (
                                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: 'spring', stiffness: 500, damping: 25 }}>
                                  <Check className="h-3 w-3 text-white" strokeWidth={3.5} />
                                </motion.span>
                              )}
                            </AnimatePresence>
                          </span>
                        </motion.button>
                      )
                    })}
                  </div>
                  {errors.needs && <p className="mt-2 text-xs font-medium text-red-600">{errors.needs}</p>}
                </fieldset>

                <fieldset>
                  <legend className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-encre/60 uppercase">
                    <Ruler className="h-3.5 w-3.5 text-feuille" /> 2. Surface estimée
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {SURFACES.map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => setForm((f) => ({ ...f, surface: f.surface === s ? '' : s }))}
                        aria-pressed={form.surface === s}
                        className={`relative rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                          form.surface === s ? 'border-foret text-white' : 'border-trait bg-lin text-encre/75 hover:border-foret/30'
                        }`}
                      >
                        {form.surface === s && <motion.span layoutId="surface-pill" className="absolute inset-0 rounded-full bg-foret" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />}
                        <span className="relative">{s}</span>
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div>
                  <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-encre/60 uppercase">3. Vos coordonnées</p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field icon={MapPin} label="Ville du chantier *" error={errors.ville}>
                      <input value={form.ville} onChange={set('ville')} autoComplete="address-level2" placeholder="Votre commune" className="w-full bg-transparent py-3.5 text-encre outline-none placeholder:text-encre/35" />
                    </Field>
                    <Field icon={Phone} label="Téléphone *" error={errors.tel}>
                      <input value={form.tel} onChange={set('tel')} type="tel" inputMode="tel" autoComplete="tel" placeholder="06 12 34 56 78" className="w-full bg-transparent py-3.5 text-encre outline-none placeholder:text-encre/35" />
                    </Field>
                    <Field icon={User} label="Nom">
                      <input value={form.nom} onChange={set('nom')} autoComplete="name" placeholder="Prénom et nom" className="w-full bg-transparent py-3.5 text-encre outline-none placeholder:text-encre/35" />
                    </Field>
                    <Field icon={AtSign} label="Email (pour recevoir le devis)" error={errors.email}>
                      <input value={form.email} onChange={set('email')} type="email" inputMode="email" autoComplete="email" placeholder="vous@exemple.fr" className="w-full bg-transparent py-3.5 text-encre outline-none placeholder:text-encre/35" />
                    </Field>
                    <div className="sm:col-span-2"><Field icon={Send} label="Précisions">
                      <input value={form.message} onChange={set('message')} placeholder="Ex : haie de 20 m à tailler, terrasse à nettoyer" className="w-full bg-transparent py-3.5 text-encre outline-none placeholder:text-encre/35" />
                    </Field></div>
                    <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" checked={form.botcheck} onChange={(e) => setForm((f) => ({ ...f, botcheck: e.target.checked }))} />
                  </div>
                </div>

                <AnimatePresence>
                  {status === 'error' && (
                    <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                      L’envoi n’a pas abouti (connexion ?). Vous pouvez réessayer, nous appeler au{' '}
                      <a href={CONTACT.phoneHref} className="font-semibold underline">{CONTACT.phoneDisplay}</a> ou{' '}
                      <a href={mailto} className="font-semibold underline">envoyer la demande par email</a>.
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex flex-col gap-4 border-t border-trait pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-relaxed text-mousse sm:max-w-xs">
                    Vos informations servent uniquement à préparer votre devis. Elles ne sont jamais revendues.
                  </p>
                  <motion.button
                    type="submit"
                    disabled={status === 'sending'}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-feuille px-7 py-4 font-semibold whitespace-nowrap text-white shadow-[0_18px_40px_-14px_rgba(74,139,59,0.9)] transition-colors hover:bg-foret"
                  >
                    {status === 'sending' ? (
                      <>Envoi en cours <Loader2 className="h-5 w-5 animate-spin" /></>
                    ) : (
                      <>Recevoir mon devis gratuit <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" /></>
                    )}
                  </motion.button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="ok"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="flex min-h-[32rem] flex-col items-center justify-center text-center"
                role="status"
              >
                <motion.svg viewBox="0 0 80 80" className="h-24 w-24">
                  <motion.circle cx="40" cy="40" r="36" fill="none" stroke="#4A8B3B" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease: EASE }} />
                  <motion.path d="M25 41l10 10 20-22" fill="none" stroke="#4A8B3B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.6, ease: EASE }} />
                </motion.svg>
                <motion.h3 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="mt-8 font-serif text-4xl font-light text-foret">
                  {status === 'ok' ? 'Demande envoyée, merci !' : 'Votre demande est prête !'}
                </motion.h3>
                <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95 }} className="mt-4 max-w-md leading-relaxed text-mousse">
                  {status === 'ok'
                    ? 'Votre demande de devis est bien arrivée chez MC Paysages. Nous vous recontactons très rapidement. Pour une urgence, appelez-nous directement.'
                    : 'Votre messagerie s’est ouverte avec le message pré-rempli : il ne reste qu’à l’envoyer. Si rien ne s’est ouvert, utilisez le bouton ci-dessous ou appelez-nous directement.'}
                </motion.p>
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }} className="mt-8 flex flex-col gap-3 sm:flex-row">
                  {status !== 'ok' && (
                    <a href={mailto} className="inline-flex items-center justify-center gap-2 rounded-full bg-feuille px-6 py-3.5 font-semibold text-white transition-colors hover:bg-foret">
                      <Mail className="h-4 w-4" /> Envoyer à {CONTACT.email}
                    </a>
                  )}
                  <a href={CONTACT.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-full border border-foret/15 px-6 py-3.5 font-semibold text-foret transition-colors hover:bg-lin">
                    <Phone className="h-4 w-4" /> {CONTACT.phoneDisplay}
                  </a>
                </motion.div>
                <button onClick={() => { setSent(false); setStatus('idle'); setForm(EMPTY) }} className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-mousse hover:text-foret">
                  <RotateCcw className="h-3.5 w-3.5" /> Nouvelle demande
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
