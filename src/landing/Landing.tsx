import { useState } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  Activity,
  Bell,
  ChevronDown,
  Droplets,
  FileText,
  Hand,
  HeartPulse,
  Lock,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  UserCheck,
  Watch,
  X,
} from 'lucide-react'
import { directionsLink, emergency, facility, faqs, heroPhoto, mailtoLink, spacePhotos } from './content'
import PhotoSlot from './PhotoSlot'

const navLinks = [
  { href: '#how', label: 'How it works' },
  { href: '#privacy', label: 'Privacy' },
  { href: '#spaces', label: 'Our spaces' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
]

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark'
const focusOnDark = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
const btnOnDark = `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 py-3 font-bold transition ${focusOnDark}`
const btnOnLight = `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 py-3 font-bold transition ${focus}`

function Heading({ eyebrow, title, dark = false }: { eyebrow: string; title: string; dark?: boolean }) {
  return (
    <div>
      <p className={`text-sm font-bold uppercase tracking-widest ${dark ? 'text-orange-300' : 'text-brand-dark'}`}>
        {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h2>
    </div>
  )
}

function FilipinoNote({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div
      lang="fil"
      className={`mt-8 rounded-xl border-l-4 p-5 text-base leading-relaxed ${
        dark ? 'border-brand bg-white/10 text-stone-100' : 'border-sage bg-white text-stone-800'
      }`}
    >
      <p className="mb-1 text-sm font-bold uppercase tracking-wide">Sa Filipino</p>
      <p>{children}</p>
    </div>
  )
}

export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="font-landing bg-cream pb-24 text-ink sm:pb-0">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Emergency bar */}
      <div className="bg-ink px-4 py-2 text-center text-sm text-stone-100">
        In an emergency, call{' '}
        <a className="font-bold underline" href={emergency.national.link}>
          {emergency.national.display}
        </a>
        . For free mental health crisis support, call{' '}
        <a className="font-bold underline" href={emergency.crisis.link}>
          {emergency.crisis.display}
        </a>{' '}
        ({emergency.crisis.name}) or{' '}
        <a className="font-bold underline" href={emergency.crisisMobile.link}>
          {emergency.crisisMobile.display}
        </a>
        .
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-cream/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2 sm:px-6">
          <a href="#top" className={`rounded-lg ${focus}`}>
            <img src="/bridges-logo.png" alt="Bridges of Hope Bulacan logo" className="h-12 w-auto" />
          </a>
          <nav aria-label="Main" className="ml-auto hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className={`rounded-lg px-3 py-2 font-medium hover:text-brand-dark ${focus}`}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="ml-auto hidden sm:block lg:ml-2">
            <a href={facility.phoneLink} className={`${btnOnLight} bg-brand-dark text-white hover:bg-orange-800`}>
              <Phone size={18} aria-hidden="true" /> Call us
            </a>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className={`ml-auto inline-flex h-12 w-12 items-center justify-center rounded-lg border border-stone-300 sm:ml-0 lg:hidden ${focus}`}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        {menuOpen && (
          <nav id="mobile-menu" aria-label="Mobile" className="border-t border-stone-200 bg-cream px-4 pb-4 lg:hidden">
            <ul className="flex flex-col">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-lg px-3 py-3 text-lg font-medium ${focus}`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <main id="main">
        {/* Hero */}
        <section id="top" className="bg-ink text-white">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-orange-300">
                The PulSense program · with {facility.name}
              </p>
              <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
                Caring for you, with a little help from technology.
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-stone-200">
                PulSense is a comfortable wristband and a secure dashboard that help the care team notice changes in
                your heart rate, oxygen level, and stress, so they can check on you sooner.
              </p>
              <p className="mt-4 inline-block rounded-full bg-white/10 px-4 py-2 text-sm text-stone-100">
                A student capstone project in development · Joining is always voluntary
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={facility.phoneLink} className={`${btnOnDark} bg-brand text-ink hover:bg-orange-400`}>
                  <Phone size={18} aria-hidden="true" /> Call us
                </a>
                <a href={mailtoLink} className={`${btnOnDark} border-2 border-white text-white hover:bg-white/10`}>
                  <Mail size={18} aria-hidden="true" /> Email us
                </a>
              </div>
              <a href="#how" className={`mt-6 inline-block rounded font-semibold text-orange-200 underline ${focusOnDark}`}>
                See how it works
              </a>
            </div>
            <PhotoSlot photo={heroPhoto} className="aspect-[4/3]" />
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="scroll-mt-20 px-4 py-16 sm:px-6 md:py-20">
          <div className="mx-auto max-w-6xl">
            <Heading eyebrow="How the wristband works" title="Three simple steps" />
            <ol className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                {
                  icon: Watch,
                  title: 'It is put on your wrist',
                  text: 'After you agree to take part, a staff member fits the wristband for you.',
                },
                {
                  icon: HeartPulse,
                  title: 'It quietly measures',
                  text: 'It collects readings such as heart rate, oxygen level, heart rate variability, and skin response, which can change with stress. The final list is still being confirmed.',
                },
                {
                  icon: Bell,
                  title: 'Staff are informed',
                  text: 'Readings go to a secure dashboard that authorized staff can see on a computer or phone. If readings pass the limits set with the facility, staff are alerted.',
                },
              ].map((s, i) => (
                <li key={s.title} className="rounded-2xl border border-stone-200 bg-white p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink font-bold text-white">
                      {i + 1}
                    </span>
                    <s.icon className="text-sage" size={28} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-stone-700">{s.text}</p>
                </li>
              ))}
            </ol>

            <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4" aria-label="Readings the wristband may collect">
              {[
                { icon: HeartPulse, label: 'Heart rate' },
                { icon: Droplets, label: 'Oxygen level' },
                { icon: Activity, label: 'Heart rate variability' },
                { icon: Hand, label: 'Skin response' },
              ].map((r) => (
                <li key={r.label} className="flex items-center gap-3 rounded-xl bg-white p-4 font-semibold">
                  <r.icon className="shrink-0 text-sage" size={24} aria-hidden="true" />
                  {r.label}
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-2xl bg-ink p-6 text-stone-100">
              <h3 className="text-lg font-bold text-white">What PulSense does not do</h3>
              <p className="mt-2 leading-relaxed">
                It does not diagnose, treat, or replace your nurses and doctors. Staff still take your blood pressure,
                temperature, and other checks in the usual way. PulSense is a student prototype and not a medical
                device.
              </p>
            </div>

            <FilipinoNote>
              Ang PulSense ay isang wristband na isinusuot sa pulso. Sinusukat nito ang tibok ng puso, oxygen sa dugo, at
              mga palatandaan ng stress para mas mabilis malaman ng mga kawani kung kailangan mo ng tulong. Hindi ito
              panggamot at hindi nito pinapalitan ang mga doktor at nars.
            </FilipinoNote>
          </div>
        </section>

        {/* Privacy */}
        <section id="privacy" className="scroll-mt-20 bg-white px-4 py-16 sm:px-6 md:py-20">
          <div className="mx-auto max-w-6xl">
            <Heading eyebrow="Privacy and consent" title="Your information stays protected" />
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {[
                {
                  icon: UserCheck,
                  title: 'It is your choice',
                  text: 'Joining is voluntary. You can say no, or stop at any time, and ask for the wristband to be taken off.',
                },
                {
                  icon: FileText,
                  title: 'Consent comes first',
                  text: 'You will get a consent form that explains what is collected, why, and for how long. A guardian’s consent is needed where the law requires it.',
                },
                {
                  icon: Lock,
                  title: 'Limited access',
                  text: 'Only authorized staff can see your readings, and every access is recorded. Family members see information only if the facility approves it.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Protected by law',
                  text: 'We follow the Data Privacy Act of 2012 (RA 10173). Where the data is stored will be agreed with the facility and explained in your consent form.',
                },
              ].map((c) => (
                <div key={c.title} className="flex gap-4 rounded-2xl border border-stone-200 bg-cream p-6">
                  <c.icon className="mt-1 shrink-0 text-sage" size={30} aria-hidden="true" />
                  <div>
                    <h3 className="text-xl font-bold">{c.title}</h3>
                    <p className="mt-2 leading-relaxed text-stone-700">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <FilipinoNote>
              Boluntaryo ang pagsali. Maaari kang tumanggi o huminto anumang oras. Ang mga awtorisadong kawani lamang ang
              makakakita ng iyong mga sukat. Bibigyan ka ng consent form bago ka sumali, at susundin namin ang Data
              Privacy Act of 2012.
            </FilipinoNote>
          </div>
        </section>

        {/* Our spaces */}
        <section id="spaces" className="scroll-mt-20 px-4 py-16 sm:px-6 md:py-20">
          <div className="mx-auto max-w-6xl">
            <Heading eyebrow="A look around" title="Our spaces" />
            <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
              {spacePhotos.map((p) => (
                <PhotoSlot key={p.caption} photo={p} />
              ))}
            </div>
            <p className="mt-6 text-sm text-stone-600">
              Photos are shared with the facility’s permission and do not show patients.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 bg-white px-4 py-16 sm:px-6 md:py-20">
          <div className="mx-auto max-w-3xl">
            <Heading eyebrow="Questions" title="Frequently asked questions" />
            <div className="mt-8 space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-xl border border-stone-300 bg-cream p-5">
                  <summary
                    className={`flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded text-lg font-semibold [&::-webkit-details-marker]:hidden ${focus}`}
                  >
                    {f.q}
                    <ChevronDown className="shrink-0 transition group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="mt-3 leading-relaxed text-stone-700">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-20 bg-ink px-4 py-16 text-white sm:px-6 md:py-20">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 md:grid-cols-2">
            <div>
              <Heading dark eyebrow="Contact" title="We are here to listen" />
              <p className="mt-4 text-lg leading-relaxed text-stone-200">
                Call or email us with any question about PulSense. Please do not include medical details in an email.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={facility.phoneLink} className={`${btnOnDark} bg-brand text-ink hover:bg-orange-400`}>
                  <Phone size={18} aria-hidden="true" /> Call {facility.phoneDisplay}
                </a>
                <a href={mailtoLink} className={`${btnOnDark} border-2 border-white text-white hover:bg-white/10`}>
                  <Mail size={18} aria-hidden="true" /> Email us
                </a>
              </div>
            </div>
            <div className="min-w-0 space-y-6 rounded-2xl bg-white/10 p-6">
              <div className="flex gap-4">
                <Phone className="mt-1 shrink-0 text-orange-300" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold uppercase tracking-wide text-stone-300">Phone</p>
                  <a className="text-lg font-semibold underline" href={facility.phoneLink}>
                    {facility.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail className="mt-1 shrink-0 text-orange-300" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-sm font-bold uppercase tracking-wide text-stone-300">Email</p>
                  <a className="text-lg font-semibold underline [overflow-wrap:anywhere]" href={mailtoLink}>
                    {facility.email}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <MapPin className="mt-1 shrink-0 text-orange-300" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold uppercase tracking-wide text-stone-300">Address</p>
                  <address className="text-lg font-semibold not-italic">{facility.address}</address>
                  <a
                    className="mt-2 inline-block font-semibold underline"
                    href={directionsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get directions (opens Google Maps)
                  </a>
                </div>
              </div>
            </div>
            <div className="md:col-span-2">
              <FilipinoNote dark>
                Tumawag o mag-email sa amin kung may tanong ka tungkol sa PulSense. Huwag nang maglagay ng mga detalyeng
                medikal sa email. Kung may emergency, tumawag sa 911.
              </FilipinoNote>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink px-4 py-10 text-stone-300 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 border-t border-white/15 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl text-sm leading-relaxed">
            <p className="font-bold text-white">PulSense · {facility.name}</p>
            <p className="mt-1">
              A student capstone project in development. It supports staff and does not diagnose or replace
              professional care. It is not a medical device.
            </p>
          </div>
          <Link
            to="/login"
            className={`inline-flex min-h-11 items-center gap-2 self-start rounded-lg border border-white/30 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10 ${focusOnDark} md:self-auto`}
          >
            <Lock size={16} aria-hidden="true" /> Staff login
          </Link>
        </div>
      </footer>

      {/* Call bar for phones */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-white/10 bg-ink p-3 sm:hidden">
        <a href={facility.phoneLink} className={`${btnOnDark} flex-1 bg-brand text-ink`}>
          <Phone size={18} aria-hidden="true" /> Call
        </a>
        <a href={mailtoLink} className={`${btnOnDark} flex-1 border-2 border-white text-white`}>
          <Mail size={18} aria-hidden="true" /> Email
        </a>
      </div>
    </div>
  )
}
